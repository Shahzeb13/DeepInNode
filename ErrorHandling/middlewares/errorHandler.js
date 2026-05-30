import pkg from 'express';
const {Response :res , Request : req} = pkg
export function errorHandler(err ,req , res , next){
    return res.status(err.statusCode).json({
        success: false,
        message: err.message,
        
    })
}