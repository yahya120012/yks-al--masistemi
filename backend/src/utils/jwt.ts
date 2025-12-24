import jwt from 'jsonwebtoken';

import { env } from '../config/env';
import { UserRole } from '../types';

interface TokenPayload {
  sub: string;
  role: UserRole;
}

const expiresIn = '2h';

export const signToken = (userId: string, role: UserRole) =>
  jwt.sign({ sub: userId, role }, env.JWT_SECRET, { expiresIn });

export const verifyToken = (token: string) => jwt.verify(token, env.JWT_SECRET) as TokenPayload;


