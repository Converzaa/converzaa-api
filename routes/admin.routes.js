const express = require('express');
const repository = require('../modules/auth/repository');
const authMiddleware = require('../middlewares/auth.middleware');
const { authorizeRoles } = require('../middlewares/role.middleware');

const router = express.Router();

router.use(authMiddleware);
router.use(authorizeRoles('admin'));

const formatUserResponse = (user) => ({
  id: user._id,
  firstName: user.firstName,
  lastName: user.lastName,
  email: user.email,
  role: user.role,
  isVerified: user.isVerified,
  createdAt: user.createdAt,
  updatedAt: user.updatedAt,
});

router.get('/', (_req, res) => {
  res.json({
    message: 'Admin routes are available',
    endpoints: {
      users: '/admin/users',
      userById: '/admin/users/:id',
      userByEmail: '/admin/users/email/:email',
      updateUserRole: '/admin/users/:id/role',
      dashboard: '/admin/dashboard',
      analytics: '/admin/analytics',
      revenue: '/admin/revenue',
    },
  });
});

router.get('/users', async (_req, res) => {
  try {
    const users = await repository.findAllUsers();
    return res.json(users.map(formatUserResponse));
  } catch (error) {
    return res.status(500).json({ error: error.message || 'Failed to fetch users' });
  }
});

router.get('/users/email/:email', async (req, res) => {
  try {
    const user = await repository.findUserByEmail(req.params.email);

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    return res.json(formatUserResponse(user));
  } catch (error) {
    return res.status(500).json({ error: error.message || 'Failed to fetch user' });
  }
});

router.get('/users/:id', async (req, res) => {
  try {
    const user = await repository.findUserById(req.params.id);

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    return res.json(formatUserResponse(user));
  } catch (error) {
    return res.status(500).json({ error: error.message || 'Failed to fetch user' });
  }
});

router.patch('/users/:id/role', async (req, res) => {
  try {
    const { role } = req.body || {};

    if (!role || !['user', 'admin'].includes(role)) {
      return res.status(400).json({ error: 'A valid role is required' });
    }

    const user = await repository.findUserById(req.params.id);

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    user.role = role;
    await user.save();

    return res.json(formatUserResponse(user));
  } catch (error) {
    return res.status(500).json({ error: error.message || 'Failed to update user role' });
  }
});

router.get('/dashboard', (_req, res) => {
  res.json({ message: 'Admin dashboard endpoint is ready' });
});

router.get('/analytics', (_req, res) => {
  res.json({ message: 'Admin analytics endpoint is ready' });
});

router.get('/revenue', (_req, res) => {
  res.json({ message: 'Admin revenue endpoint is ready' });
});

module.exports = router;
