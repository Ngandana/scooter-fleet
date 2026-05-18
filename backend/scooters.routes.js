const express = require('express');
const router = express.Router();
const { authMiddleware, roleMiddleware } = require('../middleware/auth');
const pool = require('../config/database');
const { v4: uuidv4 } = require('uuid');

router.post('/', authMiddleware, roleMiddleware(['owner']), async (req, res) => {
  try {
    const { model, cost, licensePlate, color } = req.body;
    const id = uuidv4();
    
    const result = await pool.query(
      `INSERT INTO scooters (id, owner_id, model, cost, license_plate, color, status, created_at)
       VALUES ($1, $2, $3, $4, $5, $6, 'available', NOW())
       RETURNING *`,
      [id, req.user.id, model, cost, licensePlate, color]
    );
    
    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create scooter' });
  }
});

router.get('/', authMiddleware, async (req, res) => {
  try {
    let query, params;
    
    if (req.user.role === 'owner') {
      query = 'SELECT * FROM scooters WHERE owner_id = $1 ORDER BY created_at DESC';
      params = [req.user.id];
    } else {
      return res.status(403).json({ error: 'Access denied' });
    }
    
    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch scooters' });
  }
});

router.post('/:id/assign', authMiddleware, roleMiddleware(['owner']), async (req, res) => {
  try {
    const { driverId } = req.body;
    const assignmentId = uuidv4();
    
    const result = await pool.query(
      `INSERT INTO assignments (id, scooter_id, driver_id, start_date, status)
       VALUES ($1, $2, $3, NOW(), 'active')
       RETURNING *`,
      [assignmentId, req.params.id, driverId]
    );
    
    await pool.query('UPDATE scooters SET status = $1 WHERE id = $2', ['assigned', req.params.id]);
    
    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to assign scooter' });
  }
});

module.exports = router;
