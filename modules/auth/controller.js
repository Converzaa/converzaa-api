const authService = require('./service');
const { validateRegisterPayload, validateLoginPayload } = require('./validation');

const handleError = (res, error) => {
  const status = error.status || 400;
  res.status(status).json({ error: error.message || 'Authentication failed' });
};

const register = async (req, res) => {
  try {
    const payload = validateRegisterPayload(req.body);
    const result = await authService.register(payload);
    res.status(201).json({ message: 'User registered successfully', user: result });
  } catch (error) {
    handleError(res, error);
  }
};

const login = async (req, res) => {
  try {
    const payload = validateLoginPayload(req.body);
    const result = await authService.login(payload);
    res.status(200).json({ message: 'Login successful', token: result, user: result.user });
  } catch (error) {
    handleError(res, error);
  }
};

const me = async (req, res) => {
  try {
    res.status(200).json({ user: req.user });
  } catch (error) {
    handleError(res, error);
  }
};

module.exports = {
  register,
  login,
  me,
};
