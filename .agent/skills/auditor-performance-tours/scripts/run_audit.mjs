import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { join, relative, resolve } from 'node:path';

const rootDir = resolve(process.cwd());

function walkFiles(dir) {
  if (!existsSync(dir)) return [];
  const results = [];
  for (const entry of readdirSync(dir)) {
    const fullPath = join(dir, entry);
    const stat = statSync(fullPath);
    if (stat.isDirectory()) {
      results.push(...walkFiles(fullPath));
    } else {
      results.push(fullPath);
    }
  }
  return results;
}

function parseEnvKeys(filePath) {
  if (!existsSync(filePath)) return new Set();
  const content = readFileSync(filePath, 'utf8');
  const keys = new Set();
  for (const line of content.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx > 0) {
      keys.add(trimmed.slice(0, eqIdx).trim());
    }
  }
  return keys;
}

// 1. Verificar .gitignore y archivos sensibles
const gitignorePath = join(rootDir, '.gitignore');
const gitignoreContent = existsSync(gitignorePath)
  ? readFileSync(gitignorePath, 'utf8')
  : '';
const requiredIgnoreRules = ['.env', 'node_modules/', 'dist/', '*.db', '*.sqlite'];
const missingIgnoreRules = requiredIgnoreRules.filter(
  (rule) => !gitignoreContent.includes(rule)
);

let trackedSensitiveFiles = [];
if (existsSync(join(rootDir, '.git'))) {
  try {
    const tracked = execSync('git ls-files', { cwd: rootDir, encoding: 'utf8' })
      .split(/\r?\n/)
      .filter(Boolean);
    trackedSensitiveFiles = tracked.filter(
      (file) =>
        (/(^|\/)\.env($|\.)/i.test(file) && !file.endsWith('.env.example')) ||
        /\.(db|sqlite|sqlite3)$/i.test(file)
    );
  } catch {
    // Si git no está inicializado o no responde, se reporta por .gitignore
  }
}

// 2. Escanear código fuente en backend/src y frontend/src
const sourceFiles = [
  ...walkFiles(join(rootDir, 'backend', 'src')),
  ...walkFiles(join(rootDir, 'frontend', 'src')),
];

const secretPatterns = [
  { name: 'Clave privada PEM', regex: /-----BEGIN (RSA |EC |OPENSSH )?PRIVATE KEY-----/ },
  { name: 'JWT hardcodeado', regex: /eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}/ },
  { name: 'Secreto asignado literal', regex: /(JWT_SECRET|ADMIN_PASSWORD)\s*[:=]\s*['"`][^'"`]{4,}['"`]/ },
];

const paymentPatterns = [
  { name: 'Pasarela de pago', regex: /\b(stripe|paypal|mercadopago|braintree|checkout_session)\b/i },
  { name: 'Campo de tarjeta', regex: /\b(cvv|cvc|card_number|cardNumber|credit_card|creditCard)\b/i },
];

const secretFindings = [];
const paymentFindings = [];
const consumedBackendEnv = new Set();
const consumedFrontendEnv = new Set();

for (const filePath of sourceFiles) {
  const rel = relative(rootDir, filePath).replace(/\\/g, '/');
  const content = readFileSync(filePath, 'utf8');

  for (const { name, regex } of secretPatterns) {
    if (regex.test(content)) {
      secretFindings.push(`${rel} (${name})`);
    }
  }

  for (const { name, regex } of paymentPatterns) {
    if (regex.test(content)) {
      paymentFindings.push(`${rel} (${name})`);
    }
  }

  for (const match of content.matchAll(/process\.env\.([A-Z0-9_]+)/g)) {
    consumedBackendEnv.add(match[1]);
  }
  for (const match of content.matchAll(/import\.meta\.env\.(VITE_[A-Z0-9_]+)/g)) {
    consumedFrontendEnv.add(match[1]);
  }
}

// 3. Verificar .env.example
const rootEnvKeys = parseEnvKeys(join(rootDir, '.env.example'));
const backendEnvKeys = parseEnvKeys(join(rootDir, 'backend', '.env.example'));
const frontendEnvKeys = parseEnvKeys(join(rootDir, 'frontend', '.env.example'));

const missingInBackendExample = [...consumedBackendEnv].filter(
  (key) => !backendEnvKeys.has(key)
);
const missingInFrontendExample = [...consumedFrontendEnv].filter(
  (key) => !frontendEnvKeys.has(key)
);
const missingInRootExample = [
  ...consumedBackendEnv,
  ...consumedFrontendEnv,
].filter((key) => !rootEnvKeys.has(key));

const report = {
  sourceFilesScanned: sourceFiles.length,
  gitignore: {
    passed: missingIgnoreRules.length === 0 && trackedSensitiveFiles.length === 0,
    missingIgnoreRules,
    trackedSensitiveFiles,
    hasGitRepo: existsSync(join(rootDir, '.git')),
  },
  secrets: {
    passed: secretFindings.length === 0,
    findings: secretFindings,
  },
  paymentsRN01: {
    passed: paymentFindings.length === 0,
    findings: paymentFindings,
  },
  envExamples: {
    passed:
      missingInBackendExample.length === 0 &&
      missingInFrontendExample.length === 0 &&
      missingInRootExample.length === 0,
    consumedBackendEnv: [...consumedBackendEnv].sort(),
    consumedFrontendEnv: [...consumedFrontendEnv].sort(),
    missingInBackendExample,
    missingInFrontendExample,
    missingInRootExample,
  },
};

console.log(JSON.stringify(report, null, 2));

const allPassed =
  report.gitignore.passed &&
  report.secrets.passed &&
  report.paymentsRN01.passed &&
  report.envExamples.passed;

if (!allPassed) {
  process.exitCode = 1;
}
