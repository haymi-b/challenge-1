module.exports = {
  port: process.env.PORT || 3000,
  environment: process.env.NODE_ENV || 'development',
  authTokenExpiryMinutes: 15,
  defaultPageSize: 10,
};
