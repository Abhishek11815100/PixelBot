import {Queue} from 'bullmq';


const queue = new Queue('image-queue');

await queue.add('resize-image',{
    inputPath: "/mnt/.../uploads/img.jpg",
    outputPath: "/mnt/.../processed/img-resized.jpg",
    action: "resize",      
    width: 500,          
    format: "webp",        
    quality: 80,           
    filter: "blur",        
    text: "Hello world" 
})