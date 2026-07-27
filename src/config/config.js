module.exports = {
  port: process.env.PORT || 3000,
  environment: process.env.NODE_ENV || 'development',
  authTokenExpiryMinutes: 60,
  defaultPageSize: 10,
};
