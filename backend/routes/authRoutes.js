const express = require('express');
const axios = require('axios');
const router = express.Router();
const DUMMY = process.env.DUMMYJSON_BASE || 'https://dummyjson.com';

router.post('/auth/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    const resp = await axios.post(`${DUMMY}/auth/login`, { username, password });
    res.json(resp.data);
  } catch (err) {
    const status = err.response?.status || 500;
    res.status(status).json({ message: err.response?.data || err.message });
  }
});

router.post('/auth/signup', async (req, res) => {
  try {
    const { firstName, lastName, username, password } = req.body;
    const resp = await axios.post(`${DUMMY}/users/add`, { firstName, lastName, username, password });
    res.json(resp.data);
  } catch (err) {
    const status = err.response?.status || 500;
    res.status(status).json({ message: err.response?.data || err.message });
  }
});

module.exports = router;
