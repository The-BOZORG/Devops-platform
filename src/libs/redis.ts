import { config } from '@/configs/config';
import { client } from '@/configs/redis.config';

export const saveRefreshToken = async (
  userId: string,
  token: string,
): Promise<void> => {
  await client.set(`refresh_token:${userId}`, token, {
    EX: config.REDIS_REFRESH_EXPIRY,
  });
};

export const getRefreshToken = async (
  userId: string,
): Promise<string | null> => {
  return await client.get(`refresh_token:${userId}`);
};

export const deleteRefreshToken = async (userId: string): Promise<void> => {
  await client.del(`refresh_token:${userId}`);
};
