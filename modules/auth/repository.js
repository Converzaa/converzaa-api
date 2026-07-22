const User = require('./model');

const createUser = async (userData) => User.create(userData);

const findUserByEmail = async (email, includePassword = false) => {
  const query = User.findOne({ email: email.toLowerCase().trim() });

  if (includePassword) {
    query.select('+password');
  }

  return query.exec();
};

const findUserById = async (id) => User.findById(id).exec();

const findAllUsers = async () => User.find().exec();

module.exports = {
  createUser,
  findUserByEmail,
  findUserById,
  findAllUsers,
};
