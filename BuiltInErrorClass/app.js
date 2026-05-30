import AppError from "./AppError.js";
// console.log(Error);
// const err = new Error("database failed"); 
// //  console.log(err);
//  console.log(err.message)
//  console.log("Stack Trace" ,err.stack)

function sellSandNiggers(){
    // console.log("afalfkjalfkjaf",err.message);
    throw new AppError("user Not found" , 404)
    // console.log(err)
    // err.statusCode = 404;
    // err.isOperational = true;
    // throw err
}

try{
    sellSandNiggers();
}
catch(err){
    console.log(err.message);
    console.log(err.stack);
    console.log(err.statusCode);
    console.log(err.isOperational);
}


console.log("after call")