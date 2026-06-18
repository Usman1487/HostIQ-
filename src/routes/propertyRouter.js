import express from 'express';
import propertyController from '../controllers/propertyController.js';
import protect from '../middleware/authMiddleware.js';
import upload from '../middleware/uploadMiddleware.js';



const router = express.Router();

router.get('/', propertyController.getAllProperties);
router.get('/:id', propertyController.getAllPropertiesById);
router.post('/create', protect.authMiddleware, upload.array('images', 5), propertyController.createProperty);
router.put('/:id', protect.authMiddleware, propertyController.updateProperty);
router.delete('/:id', protect.authMiddleware, propertyController.deleteProperty);

export default router;