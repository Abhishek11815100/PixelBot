import { Queue } from "bullmq";
import connection from "./redis.js";

const imageQueue = new Queue('processing-queue',{
    connection
});

export default imageQueue;