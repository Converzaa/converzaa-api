const getAuthResponse = (user, token) => ({
  user: {
    id: user._id || user.id,
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
    role: user.role,
    createdAt: user.createdAt,
  },
  token,
});

module.exports = {
  getAuthResponse,
};
