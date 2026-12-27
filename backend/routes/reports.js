const express = require('express');
const router = express.Router();
const protect = require('../middleware/authMiddleware');
const reportsController = require('../controllers/reportsController');

router.get('/', reportsController.getAllReports);
router.get('/:id', reportsController.getReportById);
router.post('/', reportsController.createReport);
router.put('/:id', reportsController.updateReport);
router.post('/:id/refresh', reportsController.refreshReport);
router.delete('/:id', protect, reportsController.deleteReport);

module.exports = router;
