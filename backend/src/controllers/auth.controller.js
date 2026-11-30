import bcrypt from 'bcryptjs';
import * as userModel from '../models/user.model.js';
import { AppError } from '../utils/appError.js';
import { signToken } from '../utils/jwt.js';

export async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    const user = await userModel.findByEmail(email);

    if (!user) {
      throw new AppError(401, 'Credenciales inválidas.');
    }

    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      throw new AppError(401, 'Credenciales inválidas.');
    }

    const token = signToken({
      sub: user.id,
      email: user.email,
      role: user.role,
    });

    res.status(200).json({
      success: true,
      data: {
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      },
    });
  } catch (error) {
    next(error);
  }
}

export async function me(req, res) {
  res.status(200).json({
    success: true,
    data: {
      user: req.user,
    },
  });
}
