const db = require('../config/db');

class Enquiry {
  static async create(name, email, course_interest) {
    return new Promise((resolve, reject) => {
      db.run(
        'INSERT INTO enquiries (name, email, course_interest) VALUES (?, ?, ?)',
        [name, email, course_interest],
        function (err) {
          if (err) reject(err);
          resolve({ id: this.lastID, name, email, course_interest, is_claimed: false });
        }
      );
    });
  }

  static async getPublicEnquiries() {
    return new Promise((resolve, reject) => {
      db.all('SELECT * FROM enquiries WHERE is_claimed = FALSE', [], (err, rows) => {
        if (err) reject(err);
        resolve(rows);
      });
    });
  }

  static async getClaimedEnquiries(employeeId) {
    return new Promise((resolve, reject) => {
      db.all('SELECT * FROM enquiries WHERE is_claimed = TRUE AND claimed_by = ?', [employeeId], (err, rows) => {
        if (err) reject(err);
        resolve(rows);
      });
    });
  }

  static async claimEnquiry(enquiryId, employeeId) {
    return new Promise((resolve, reject) => {
      db.run(
        'UPDATE enquiries SET is_claimed = TRUE, claimed_by = ? WHERE id = ? AND is_claimed = FALSE',
        [employeeId, enquiryId],
        function (err) {
          if (err) reject(err);
          if (this.changes === 0) reject(new Error('Enquiry already claimed or not found'));
          resolve({ message: 'Enquiry claimed successfully' });
        }
      );
    });
  }
}

module.exports = Enquiry;