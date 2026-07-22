const express = require('express');
const repository = require('../modules/auth/repository');

const router = express.Router();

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

router.get('/', async (_req, res) => {
  try {
    const users = await repository.findAllUsers();
    return res.json(users.map(formatUserResponse));
  } catch (error) {
    return res.status(500).json({ error: error.message || 'Failed to fetch users' });
  }
});

router.get('/email/:email', async (req, res) => {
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

router.get('/:id', async (req, res) => {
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

module.exports = router;
