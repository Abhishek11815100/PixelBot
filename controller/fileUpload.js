import redis from '../utils/redis.js';
import imageQueue from "../utils/imageQueue.js";
import logger from '../utils/logger.js';

export default async function fileUpload(req,res){
    try{
        if(!req.file){
            return res.status(400).json({error: 'File not uploaded'});
        }

        const fileInfo = {
            id: req.file.filename,
            originalName: req.file.originalName,
            size: req.file.size,
            type: req.file.mimtype,
            path: req.file.path
        }

        const imagePath= req.file.path;

        const cacheKey =`image:${imagePath}:resize:500`// hardcoded values
        const cached = await redis.get(cacheKey);

        if(cached){
            logger.info({requestId:req.requestId},"response from cache");
            return res.json({
                fromCache: true,
                ...JSON.parse(cached)
            })
        };

        await imageQueue.add('resize-image',{
            inputPath: imagePath,
            outputPat: "/mnt/d/NodeJS/PixelBot/uploads/processed",
            action: "resize",      
            width: 500,          
            format: "webp",        
            quality: 80,           
            filter: "blur",        
            text: "Hello world",
            requestId:req.requestId
        })

        logger.info({imagePath}," task added to queue");

        return res.status(200).json({message:'Image received, processing started in background',requestId:req.requestId,file:fileInfo});
    }catch(err){
        if(err){
            console.log(err);
            return res.status(500).json({error:err});
        }
    }
}