const db = require('./db');
const bcrypt = require('bcrypt');

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE,
      password TEXT
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS employees (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      firstName TEXT NOT NULL,
      lastName TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      position TEXT,
      salary REAL
    )
  `);

  const admin = { username: 'admin', password: 'admin123' };
  const saltRounds = 10;
  db.get('SELECT * FROM users WHERE username = ?', [admin.username], (err, row) => {
    if (err) throw err;
    if (!row) {
      bcrypt.hash(admin.password, saltRounds, (err, hash) => {
        if (err) throw err;
        db.run('INSERT INTO users (username, password) VALUES (?,?)', [admin.username, hash], (err) => {
          if (err) throw err;
          console.log('Seeded admin user (username: admin, password: admin123)');
          db.close();
        });
      });
    } else {
      console.log('Admin user already exists');
      db.close();
    }
  });
});
