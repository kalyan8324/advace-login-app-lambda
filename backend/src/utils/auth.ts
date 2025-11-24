export const generateAccessToken = (userId: string): string => {
  // Short-lived access token (15 minutes)
  const payload = { userId, type: 'access', exp: Date.now() + 15 * 60 * 1000 };
  return Buffer.from(JSON.stringify(payload)).toString('base64');
};

export const generateRefreshToken = (userId: string): string => {
  // Long-lived refresh token (7 days)
  const payload = { userId, type: 'refresh', exp: Date.now() + 7 * 24 * 60 * 60 * 1000 };
  return Buffer.from(JSON.stringify(payload)).toString('base64');
};

export const parseToken = (token: string): any => {
  try {
    return JSON.parse(Buffer.from(token, 'base64').toString('utf-8'));
  } catch (e) {
    return null;
  }
};

export const verifyPassword = (password: string, hash: string): boolean => {
  // In a real app, use bcrypt
  return password === hash;
};
