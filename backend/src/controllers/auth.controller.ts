import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import prisma from '../config/prisma';
import { signToken } from '../utils/jwt';
import { ApiResponse } from '../utils/apiResponse';
import { AuthenticatedRequest } from '../middleware/auth.middleware';

export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { usernameOrEmail, password } = req.body;

    const admin = await prisma.admin.findFirst({
      where: {
        OR: [{ email: usernameOrEmail }, { username: usernameOrEmail }],
      },
    });

    if (!admin) {
      ApiResponse.unauthorized(res, 'Invalid credentials');
      return;
    }

    const isMatch = await bcrypt.compare(password, admin.passwordHash);
    if (!isMatch) {
      ApiResponse.unauthorized(res, 'Invalid credentials');
      return;
    }

    const token = signToken({
      id: admin.id,
      username: admin.username,
      role: admin.role,
    });

    ApiResponse.success(
      res,
      {
        token,
        user: {
          id: admin.id,
          username: admin.username,
          email: admin.email,
          role: admin.role,
        },
      },
      'Authentication successful'
    );
  } catch (error: any) {
    ApiResponse.error(res, error.message || 'Login failed');
  }
};

export const getMe = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    if (!req.user) {
      ApiResponse.unauthorized(res, 'Not authenticated');
      return;
    }

    const admin = await prisma.admin.findUnique({
      where: { id: req.user.id },
      select: {
        id: true,
        username: true,
        email: true,
        role: true,
        createdAt: true,
      },
    });

    if (!admin) {
      ApiResponse.notFound(res, 'Admin account not found');
      return;
    }

    ApiResponse.success(res, admin, 'User profile retrieved');
  } catch (error: any) {
    ApiResponse.error(res, error.message);
  }
};

export const updatePassword = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    if (!req.user) {
      ApiResponse.unauthorized(res, 'Not authenticated');
      return;
    }

    const { currentPassword, newPassword } = req.body;

    const admin = await prisma.admin.findUnique({
      where: { id: req.user.id },
    });

    if (!admin) {
      ApiResponse.notFound(res, 'Admin account not found');
      return;
    }

    const isMatch = await bcrypt.compare(currentPassword, admin.passwordHash);
    if (!isMatch) {
      ApiResponse.badRequest(res, 'Current password does not match');
      return;
    }

    const newPasswordHash = await bcrypt.hash(newPassword, 12);

    await prisma.admin.update({
      where: { id: admin.id },
      data: { passwordHash: newPasswordHash },
    });

    ApiResponse.success(res, null, 'Password updated successfully');
  } catch (error: any) {
    ApiResponse.error(res, error.message);
  }
};
