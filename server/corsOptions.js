
const configuredOrigin = (
  process.env.CLIENT_URL || 'http://localhost:5173'
).trim().replace(/\/+$/, '');

const isDevelopment = process.env.NODE_ENV !== 'production';

const origin = (requestOrigin, callback) => {
  if (!requestOrigin) {
    return callback(null, true);
  }

  const normalizedOrigin = requestOrigin.replace(/\/+$/, '');

  const isLocalDevelopmentOrigin =
    isDevelopment &&
    /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(normalizedOrigin);

  const isAllowedOrigin =
    normalizedOrigin === configuredOrigin || isLocalDevelopmentOrigin;

  if (isAllowedOrigin) {
    return callback(null, true);
  }

  console.error('Blocked CORS origin:', requestOrigin);
  return callback(new Error('Not allowed by CORS'));
};

module.exports = {
  origin,
  credentials: true,
};
