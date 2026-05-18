const express = require('express');
const router = express.Router();
const { authMiddleware, roleMiddleware } = require('../middleware/auth');
const pool = require('../config/database');
const { v4: uuidv4 } = require('uuid');

// Create service request
router.post('/', authMiddleware, roleMiddleware(['driver', 'owner']), async (req, res) => {
  try {
    const { scooterId, serviceType } = req.body;
    const id = uuidv4();
    
    const result = await pool.query(
      `INSERT INTO services (id, scooter_id, driver_id, service_type, status, created_at)
       VALUES ($1, $2, $3, $4, 'pending', NOW())
       RETURNING *`,
      [id, scooterId, req.user.id, serviceType]
    );
    
    // Update scooter status
    await pool.query('UPDATE scooters SET status = $1 WHERE id = $2', ['in_service', scooterId]);
    
    // Emit real-time event
    req.app.locals.io.emit('service_created', result.rows[0]);
    
    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create service' });
  }
});

// Get service details
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM services WHERE id = $1', [req.params.id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Service not found' });
    }
    
    const service = result.rows[0];
    const photos = await pool.query('SELECT * FROM photos WHERE service_id = $1', [req.params.id]);
    
    res.json({ ...service, photos: photos.rows });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch service' });
  }
});

// Update service status
router.patch('/:id/status', authMiddleware, async (req, res) => {
  try {
    const { status } = req.body;
    
    const result = await pool.query(
      'UPDATE services SET status = $1, updated_at = NOW() WHERE id = $2 RETURNING *',
      [status, req.params.id]
    );
    
    req.app.locals.io.emit('service_updated', result.rows[0]);
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update service' });
  }
});

// Assign mechanic
router.post('/:id/assign-mechanic', authMiddleware, roleMiddleware(['owner']), async (req, res) => {
  try {
    const { mechanicId } = req.body;
    
    const result = await pool.query(
      'UPDATE services SET mechanic_id = $1, status = $2, updated_at = NOW() WHERE id = $3 RETURNING *',
      [mechanicId, 'assigned_mechanic', req.params.id]
    );
    
    req.app.locals.io.emit('mechanic_assigned', result.rows[0]);
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to assign mechanic' });
  }
});

// Upload service photo
router.post('/:id/photos', authMiddleware, async (req, res) => {
  try {
    const { photoUrl, uploadedBy } = req.body;
    const photoId = uuidv4();
    
    const result = await pool.query(
      `INSERT INTO photos (id, service_id, uploaded_by, url, created_at)
       VALUES ($1, $2, $3, $4, NOW())
       RETURNING *`,
      [photoId, req.params.id, uploadedBy, photoUrl]
    );
    
    req.app.locals.io.emit('photo_uploaded', result.rows[0]);
    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to upload photo' });
  }
});

module.exports = router;
