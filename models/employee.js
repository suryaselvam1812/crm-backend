const db = require('../config/db');
const bcrypt = require('bcryptjs');

class Employee {
  static async register(email, password, name) {
    const hashedPassword = await bcrypt.hash(password, 10);
    return new Promise((resolve, reject) => {
      db.run(
        'INSERT INTO employees (email, password, name) VALUES (?, ?, ?)',
        [email, hashedPassword, name],
        function (err) {
          if (err) reject(err);
          resolve({ id: this.lastID, email, name });
        }
      );
    });
  }

  static async login(email, password) {
    return new Promise((resolve, reject) => {
      db.get('SELECT * FROM employees WHERE email = ?', [email], async (err, row) => {
        if (err) return reject(err);
        if (!row) return reject(new Error('Employee not found'));

        const isMatch = await bcrypt.compare(password, row.password);
        if (!isMatch) return reject(new Error('Invalid credentials'));

        resolve({ id: row.id, email: row.email, name: row.name });
      });
    });
  }
}

module.exports = Employee;