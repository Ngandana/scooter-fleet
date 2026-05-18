const pool = require('../config/database');
const { v4: uuidv4 } = require('uuid');

class Payment {
  static async create(serviceId, amount, paymentMethod = 'payfast') {
    const id = uuidv4();
    
    const result = await pool.query(
      `INSERT INTO payments (id, service_id, amount, status, payment_method, created_at)
       VALUES ($1, $2, $3, 'pending', $4, NOW())
       RETURNING *`,
      [id, serviceId, amount, paymentMethod]
    );
    
    return result.rows[0];
  }
  
  static async updateStatus(id, status, transactionId = null) {
    const result = await pool.query(
      'UPDATE payments SET status = $1, transaction_id = $2, updated_at = NOW() WHERE id = $3 RETURNING *',
      [status, transactionId, id]
    );
    return result.rows[0];
  }
  
  static async getPaymentsByService(serviceId) {
    const result = await pool.query(
      'SELECT * FROM payments WHERE service_id = $1 ORDER BY created_at DESC',
      [serviceId]
    );
    return result.rows;
  }
}

module.exports = Payment;
