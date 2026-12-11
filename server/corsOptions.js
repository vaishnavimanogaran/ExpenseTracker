const configuredOrigin = process.env.CLIENT_URL || 'http://localhost:5173';
const isDevelopment = process.env.NODE_ENV !== 'production';

const origin = (requestOrigin, callback) => {
  if (!requestOrigin) return callback(null, true);

  const isLocalDevelopmentOrigin =
    isDevelopment && /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(requestOrigin);

  callback(null, requestOrigin === configuredOrigin || isLocalDevelopmentOrigin);
};

module.exports = { origin, credentials: true };
