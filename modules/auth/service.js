const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const env = require('../../config/env');
const repository = require('./repository');

const createToken = (user) =>
  jwt.sign(
    { id: user._id, email: user.email, role: user.role }, 
    env.JWT_SECRET,
    { expiresIn: '7d' }
  );

const register = async ({ firstName, lastName, email, password, role }) => {
  const normalizedEmail = email.toLowerCase().trim();
  const existingUser = await repository.findUserByEmail(normalizedEmail);

  if (existingUser) {
    const error = new Error('Email is already registered');
    error.status = 409;
    throw error;
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await repository.createUser({
    firstName,
    lastName,
    email: normalizedEmail,
    password: hashedPassword,
    role: role || 'user',
  });

  return {
    user: {
      id: user._id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      role: user.role,
      createdAt: user.createdAt,
    },
    token: createToken(user),
  };
};

const login = async ({ email, password }) => {
  const normalizedEmail = email.toLowerCase().trim();
  const user = await repository.findUserByEmail(normalizedEmail, true);

  if (!user) {
    const error = new Error('Invalid email or password');
    error.status = 401;
    throw error;
  }

  const passwordMatches = await bcrypt.compare(password, user.password);
  if (!passwordMatches) {
    const error = new Error('Invalid email or password');
    error.status = 401;
    throw error;
  }

  return {
    user: {
      id: user._id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      role: user.role,
      createdAt: user.createdAt,
    },
    token: createToken(user),
  };
};

module.exports = {
  register,
  login,
};
