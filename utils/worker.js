import { Worker } from "bullmq";
import connection from "./redis.js";
import redis from "./redis.js";
import path from "path";
import logger from "./logger.js";
import { resize, convert, compress, filter, watermark } from "../controller/ImageProcessing.js";   

const worker = new Worker(
    "processing-queue",
    async (job) => {

        const {requestId} = job.data;

        logger.info({jobId: job.id, JobData: job.data,requestId}, "Job started");
        const { action, inputPath, outputPat } = job.data;
        const outputPath = path.join(outputPat,`${job.id}.jpg`);



        try{
            let result;

            switch (action) {
                case "resize":
                    logger.info({inputPath,requestId},"Resizing image")
                    result = await resize(inputPath, outputPath, job.data.width);
                    break;

                case "convert":
                    result = await convert(inputPath, outputPath, job.data.format);
                    break;

                case "compress":
                    result = await compress(inputPath, outputPath, job.data.quality);
                    break;

                case "filter":
                    result = await filter(inputPath, outputPath, job.data.filterType);
                    break;

                case "watermark":
                    result = await watermark(inputPath, outputPath, job.data.text);
                    break;

                default:
                    throw new Error(`Unknown action: ${action}`);
            }

            
            logger.info({JobId: job.id, requestId,action:action, result:result }, `Job completed, Image ${action}ed`);

            const cacheKey =`image:${inputPath}:resize:500` // hardcoded values
            worker.on('completed', async (job,result)=>{
                await redis.set(cacheKey, JSON.stringify(result),'EX', 3600);
            })

            return { 
                id: job.id,
                action,
                output: result 
            };
        }catch(err){
            logger.error({JobId: job.id, requestId ,error: err.message}, "Job failed");
            throw err;
        }
        
    },
    { connection }
);

export default worker;
