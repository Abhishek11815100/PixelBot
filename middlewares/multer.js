import multer from "multer";
import fs from 'fs';
import path from 'path';
import {v4 as uuidv4} from 'uuid'


const uploadPathDir = path.join(process.cwd(), 'uploads');
if(!fs.existsSync(uploadPathDir)){
    fs.mkdirSync(uploadPathDir);
}

const storage = multer.diskStorage({
    destination: function(req,file,cb){
        cb(null,uploadPathDir);
    },
    filename: function(req,file,cb){
        const prefix = uuidv4();
        cb(null,file.originalname)
    }
})



const upload = multer({
    storage,
    fileFilter: function(req,file,cb){
        const allowed = ['image/jpeg','image/png','image/webp'];
        if(!allowed.includes(file.mimetype)){
            return cb(new Error('Unsupported file format'), false);
        }
        cb(null,true);
    },
    limits :{fileSize: 10*1024*1024}
})

export default upload;