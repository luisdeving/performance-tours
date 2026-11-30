import { STATUS_MAP } from '../../config/constants.js';

export default function StatusBadge({ status }) {
  const config = STATUS_MAP[status] || {
    label: status || 'Pendiente',
    badgeClass: 'bg-slate-100 text-slate-700 border-slate-200',
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${config.badgeClass}`}
    >
      {config.label}
    </span>
  );
}
