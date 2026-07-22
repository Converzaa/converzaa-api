const isValidEmail = (value) =>
  typeof value === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

const validateRegisterPayload = (payload) => {
  if (!payload || typeof payload !== 'object') {
    throw new Error('Invalid request payload');
  }

  const { firstName = '', lastName = '', email, password } = payload;

  if (!email || !isValidEmail(email)) {
    throw new Error('Valid email is required');
  }

  if (!password || typeof password !== 'string' || password.length < 6) {
    throw new Error('Password must be at least 6 characters');
  }

  return {
    firstName: String(firstName).trim(),
    lastName: String(lastName).trim(),
    email: email.toLowerCase().trim(),
    password,
  };
};

const validateLoginPayload = (payload) => {
  if (!payload || typeof payload !== 'object') {
    throw new Error('Invalid request payload');
  }

  const { email, password } = payload;

  if (!email || !isValidEmail(email)) {
    throw new Error('Valid email is required');
  }

  if (!password || typeof password !== 'string') {
    throw new Error('Password is required');
  }

  return {
    email: email.toLowerCase().trim(),
    password,
  };
};

module.exports = {
  validateRegisterPayload,
  validateLoginPayload,
};
