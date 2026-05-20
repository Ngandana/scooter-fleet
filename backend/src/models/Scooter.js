const pool = require('../config/database');
const { v4: uuidv4 } = require('uuid');

class Scooter {
  static async create(ownerId, model, cost, licensePlate = null, color = null) {
    const id = uuidv4();
    
    const result = await pool.query(
      `INSERT INTO scooters (id, owner_id, model, cost, license_plate, color, status, created_at)
       VALUES ($1, $2, $3, $4, $5, $6, 'available', NOW())
       RETURNING *`,
      [id, ownerId, model, cost, licensePlate, color]
    );
    
    return result.rows[0];
  }
  
  static async findById(id) {
    const result = await pool.query('SELECT * FROM scooters WHERE id = $1', [id]);
    return result.rows[0];
  }
  
  static async findByOwnerId(ownerId) {
    const result = await pool.query(
      'SELECT * FROM scooters WHERE owner_id = $1 ORDER BY created_at DESC',
      [ownerId]
    );
    return result.rows;
  }
  
  static async updateStatus(id, status) {
    const result = await pool.query(
      'UPDATE scooters SET status = $1, updated_at = NOW() WHERE id = $2 RETURNING *',
      [status, id]
    );
    return result.rows[0];
  }
  
  static async assignToDriver(scooterId, driverId) {
    const assignmentId = uuidv4();
    const result = await pool.query(
      `INSERT INTO assignments (id, scooter_id, driver_id, start_date, status, created_at)
       VALUES ($1, $2, $3, NOW(), 'active', NOW())
       RETURNING *`,
      [assignmentId, scooterId, driverId]
    );
    await this.updateStatus(scooterId, 'assigned');
    return result.rows[0];
  }
}

module.exports = Scooter;
