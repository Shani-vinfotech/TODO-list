const express = require('express');
const axios = require('axios');
const router = express.Router();
const DUMMY = process.env.DUMMYJSON_BASE || 'https://dummyjson.com';

function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization || '';
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Authorization required' });
  }
  next();
}

router.get('/user/:userId', requireAuth, async (req, res) => {
  try {
    const { userId } = req.params;
    const resp = await axios.get(`${DUMMY}/users/${userId}/todos`, {
      headers: { Authorization: req.headers.authorization }
    });
    res.json(resp.data);
  } catch (err) {
    const status = err.response?.status || 500;
    res.status(status).json({ message: err.response?.data || err.message });
  }
});

router.post('/add', requireAuth, async (req, res) => {
  try {
    const resp = await axios.post(`${DUMMY}/todos/add`, req.body, {
      headers: { Authorization: req.headers.authorization }
    });
    res.json(resp.data);
  } catch (err) {
    const status = err.response?.status || 500;
    res.status(status).json({ message: err.response?.data || err.message });
  }
});

router.delete('/:id', requireAuth, async (req, res) => {
  try {
    const resp = await axios.delete(`${DUMMY}/todos/${req.params.id}`, {
      headers: { Authorization: req.headers.authorization }
    });
    res.json(resp.data);
  } catch (err) {
    const status = err.response?.status || 500;
    res.status(status).json({ message: err.response?.data || err.message });
  }
});

router.put('/:id', requireAuth, async (req, res) => {
  try {
    const resp = await axios.put(`${DUMMY}/todos/${req.params.id}`, req.body, {
      headers: { Authorization: req.headers.authorization }
    });
    res.json(resp.data);
  } catch (err) {
    const status = err.response?.status || 500;
    res.status(status).json({ message: err.response?.data || err.message });
  }
});

module.exports = router;
