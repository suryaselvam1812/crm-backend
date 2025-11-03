const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const Employee = require('../models/employee');
require('dotenv').config();

router.post('/register', async (req, res) => {
  const { email, password, name } = req.body;
  try {
    const employee = await Employee.register(email, password, name);
    const token = jwt.sign({ id: employee.id, email: employee.email }, process.env.JWT_SECRET || 'secret_key', {
      expiresIn: '1h',
    });
    res.status(201).json({ employee, token });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const employee = await Employee.login(email, password);
    const token = jwt.sign({ id: employee.id, email: employee.email }, process.env.JWT_SECRET || 'secret_key', {
      expiresIn: '1h',
    });
    res.json({ employee, token });
  } catch (error) {
    res.status(401).json({ message: error.message });
  }
});

module.exports = router;