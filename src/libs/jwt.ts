import jwt, { SignOptions } from 'jsonwebtoken';
import type { Response } from 'express';
import { config } from '@/configs/config';
import { TokenPayload } from '@/utils/interfaces';

export const accessToken = (payload: TokenPayload): string => {
  const token = jwt.sign(payload, config.JWT_ACCESS_SECRET, {
    expiresIn: config.JWT_ACCESS_EXPIRY as SignOptions['expiresIn'],
  });
  return token;
};

export const refreshToken = (payload: TokenPayload): string => {
  const token = jwt.sign(payload, config.JWT_REFRESH_SECRET, {
    expiresIn: config.JWT_REFRESH_EXPIRY as SignOptions['expiresIn'],
  });
  return token;
};

export const verifyAccessToken = (token: string): TokenPayload => {
  return jwt.verify(token, config.JWT_ACCESS_SECRET) as TokenPayload;
};

export const verifyRefreshToken = (token: string): TokenPayload => {
  return jwt.verify(token, config.JWT_REFRESH_SECRET) as TokenPayload;
};

export const setTokenToCookie = (res: Response, token: string): void => {
  const options = {
    httpOnly: true,
    secure: config.NODE_ENV === 'production',
    sameSite: 'strict' as const,
    maxAge: 7 * 24 * 60 * 60 * 1000,
  };
  res.cookie('refreshToken', token, options);
};

export const deleteTokenToCookie = (res: Response): void => {
  res.clearCookie('refreshToken', {
    httpOnly: true,
    secure: config.NODE_ENV === 'production',
    sameSite: 'strict' as const,
  });
};
