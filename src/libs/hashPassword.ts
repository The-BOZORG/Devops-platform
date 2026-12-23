import agron2 from 'argon2';

export function hashPassword(password: string): Promise<string> {
  return agron2.hash(password);
}

export function comparePassword(
  password: string,
  hashPassword: string,
): Promise<boolean> {
  return agron2.verify(hashPassword, password);
}
