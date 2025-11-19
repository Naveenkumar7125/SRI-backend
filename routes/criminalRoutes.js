const express = require('express');
const router = express.Router();
const upload = require('../middleware/uploadMulter');
const controller = require('../controllers/criminalController');

/**
 * POST /api/criminals
 * multipart/form-data:
 * fields: status, fullName, age, contact, description, crimeOrReason, reward, lastSeenDateTime, lastSeenLocation
 * files: images (array, max 6)
 */
router.post('/', upload.array('images', 6), controller.createCriminal);

// GET /api/criminals?status=Wanted&q=name
router.get('/', controller.listCriminals);

// GET single
router.get('/:id', controller.getCriminalById);

// DELETE single
router.delete('/:id', controller.deleteCriminal);

module.exports = router;
