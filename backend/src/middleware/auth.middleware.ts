import { NextFunction, Request, Response } from 'express';

import { verifyToken } from '../utils/jwt';
import { UserRole } from '../types';

export interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    role: UserRole;
  };
}

export const authenticate =
  (roles: UserRole[] = []) =>
  (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization;

    if (!authHeader?.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Yetkilendirme gerekli.' });
    }

    try {
      const token = authHeader.split(' ')[1];
      if (!token) {
        return res.status(401).json({ message: 'Token bulunamadı.' });
      }
      const payload = verifyToken(token);

      if (roles.length && !roles.includes(payload.role)) {
        return res.status(403).json({ message: 'Bu işlem için yetkin yok.' });
      }

      req.user = { id: payload.sub, role: payload.role };
      return next();
    } catch {
      return res.status(401).json({ message: 'Token doğrulanamadı.' });
    }
  };


