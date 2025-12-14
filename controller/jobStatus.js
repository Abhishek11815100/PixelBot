import imageQueue from "../utils/imageQueue.js";


export default async function jobStatus(req,res) {
    try{
        const JobId = req.params.id;

        const job = await imageQueue.getJob(JobId);
        console.log({'job':job});

        if(!job){
            return res.status(400).json({'message': 'Invalid Job Id'});
        }

        const state = await job.getState();
        const progress = job.progress;

        
        const response = {
            JobId: JobId,
            state:state,
            progress:progress
        }

        if(state==='completed'){
            response.result = job.returnvalue;
        }

        if(state==='failed'){
            response.error = job.failedReason;
        }

        return res.status(200).json(response);
    }catch(err){
        return res.status(500).json({'err':err})
    }
}