import express from 'express';
import fileUpload from '../controller/fileUpload.js';
import upload from '../middlewares/multer.js';
import jobStatus from '../controller/jobStatus.js';
import redisLimiter from '../utils/rateLimiter.js'
import logger from '../utils/logger.js';

const router = express.Router();

router.post('/upload',
    (req,res,next)=>{logger.info({requestId: req.requestId},"New upload request received")
        next();
    },
    redisLimiter, 
    upload.single('image'),
    fileUpload
);
router.get('/status/:id',redisLimiter,jobStatus)

export default router;