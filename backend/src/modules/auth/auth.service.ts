import bcrypt from 'bcryptjs';
import { randomUUID } from 'crypto';
import { z } from 'zod';

import { mockUsers } from '../../../data/mockData';
import { signToken } from '../../utils/jwt';
import { User } from '../../types';
import { loginSchema, registerSchema } from './auth.schema';

const sanitize = (user: User) => ({
  id: user.id,
  email: user.email,
  fullName: user.fullName,
  role: user.role,
  goal: user.goal,
});

export const register = async (payload: z.infer<typeof registerSchema>) => {
  const exists = mockUsers.find((user) => user.email === payload.email);

  if (exists) {
    throw new Error('Bu e-posta ile kayıt mevcut.');
  }

  const hashedPassword = await bcrypt.hash(payload.password, 10);

  const newUser: User = {
    id: randomUUID(),
    email: payload.email,
    fullName: payload.fullName,
    hashedPassword,
    role: 'student',
    goal: payload.goal,
  };

  mockUsers.push(newUser);

  const token = signToken(newUser.id, newUser.role);

  return { token, user: sanitize(newUser) };
};

export const login = async (payload: z.infer<typeof loginSchema>) => {
  const user = mockUsers.find((item) => item.email === payload.email);

  if (!user) {
    throw new Error('Kullanıcı bulunamadı.');
  }

  const isPasswordValid = await bcrypt.compare(payload.password, user.hashedPassword);

  if (!isPasswordValid) {
    throw new Error('Şifre hatalı.');
  }

  const token = signToken(user.id, user.role);
  return { token, user: sanitize(user) };
};


