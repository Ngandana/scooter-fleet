const pool = require('../config/database');
const { v4: uuidv4 } = require('uuid');

class Service {
  static async create(scooterId, driverId, serviceType, cost = null) {
    const id = uuidv4();
    
    const result = await pool.query(
      `INSERT INTO services (id, scooter_id, driver_id, service_type, cost, status, created_at)
       VALUES ($1, $2, $3, $4, $5, 'pending', NOW())
       RETURNING *`,
      [id, scooterId, driverId, serviceType, cost]
    );
    
    return result.rows[0];
  }
  
  static async findById(id) {
    const result = await pool.query('SELECT * FROM services WHERE id = $1', [id]);
    return result.rows[0];
  }
  
  static async updateStatus(id, status) {
    const result = await pool.query(
      'UPDATE services SET status = $1, updated_at = NOW() WHERE id = $2 RETURNING *',
      [status, id]
    );
    return result.rows[0];
  }
  
  static async assignMechanic(serviceId, mechanicId) {
    const result = await pool.query(
      'UPDATE services SET mechanic_id = $1, status = $2, updated_at = NOW() WHERE id = $3 RETURNING *',
      [mechanicId, 'in_progress', serviceId]
    );
    return result.rows[0];
  }
  
  static async uploadPhoto(serviceId, uploadedBy, photoUrl) {
    const id = uuidv4();
    const result = await pool.query(
      `INSERT INTO photos (id, service_id, uploaded_by, url, created_at)
       VALUES ($1, $2, $3, $4, NOW())
       RETURNING *`,
      [id, serviceId, uploadedBy, photoUrl]
    );
    return result.rows[0];
  }
  
  static async getServicePhotos(serviceId) {
    const result = await pool.query(
      'SELECT * FROM photos WHERE service_id = $1 ORDER BY created_at DESC',
      [serviceId]
    );
    return result.rows;
  }
}

module.exports = Service;
