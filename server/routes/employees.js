const express = require('express');
const { body, validationResult } = require('express-validator');
const db = require('../db');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

router.use(authenticateToken);

router.get('/', (req, res) => {
  db.all('SELECT * FROM employees', [], (err, rows) => {
    if (err) return res.status(500).json({ message: 'DB error' });
    res.json(rows || []);
  });
});

router.get('/:id', (req, res) => {
  const id = req.params.id;
  db.get('SELECT * FROM employees WHERE id = ?', [id], (err, row) => {
    if (err) return res.status(500).json({ message: 'DB error' });
    if (!row) return res.status(404).json({ message: 'Not found' });
    res.json(row);
  });
});

router.post(
  '/',
  body('firstName').notEmpty().withMessage('First name required'),
  body('lastName').notEmpty().withMessage('Last name required'),
  body('email').isEmail().withMessage('Valid email required'),
  body('salary').optional().isFloat({ min: 0 }).withMessage('Salary must be positive'),
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { firstName, lastName, email, position, salary } = req.body;
    db.run(
      'INSERT INTO employees (firstName,lastName,email,position,salary) VALUES (?,?,?,?,?)',
      [firstName, lastName, email, position || null, salary || null],
      function (err) {
        if (err) {
          if (err.message && err.message.includes('UNIQUE')) return res.status(400).json({ message: 'Email already exists' });
          return res.status(500).json({ message: 'DB error' });
        }
        db.get('SELECT * FROM employees WHERE id = ?', [this.lastID], (err, row) => {
          if (err) return res.status(500).json({ message: 'DB error' });
          res.status(201).json(row);
        });
      }
    );
  }
);

router.put(
  '/:id',
  body('firstName').notEmpty().withMessage('First name required'),
  body('lastName').notEmpty().withMessage('Last name required'),
  body('email').isEmail().withMessage('Valid email required'),
  body('salary').optional().isFloat({ min: 0 }).withMessage('Salary must be positive'),
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const id = req.params.id;
    const { firstName, lastName, email, position, salary } = req.body;
    db.run(
      'UPDATE employees SET firstName=?, lastName=?, email=?, position=?, salary=? WHERE id = ?',
      [firstName, lastName, email, position || null, salary || null, id],
      function (err) {
        if (err) {
          if (err.message && err.message.includes('UNIQUE')) return res.status(400).json({ message: 'Email already exists' });
          return res.status(500).json({ message: 'DB error' });
        }
        if (this.changes === 0) return res.status(404).json({ message: 'Not found' });
        db.get('SELECT * FROM employees WHERE id = ?', [id], (err, row) => {
          if (err) return res.status(500).json({ message: 'DB error' });
          res.json(row);
        });
      }
    );
  }
);

router.delete('/:id', (req, res) => {
  const id = req.params.id;
  db.run('DELETE FROM employees WHERE id = ?', [id], function (err) {
    if (err) return res.status(500).json({ message: 'DB error' });
    if (this.changes === 0) return res.status(404).json({ message: 'Not found' });
    res.status(204).send();
  });
});

module.exports = router;
