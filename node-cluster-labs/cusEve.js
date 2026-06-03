console.log("Custom Event Emitter Lab");
const EventEmitter = require("events");

const appEvent =new EventEmitter();
console.log(appEvent)
appEvent.on("programmingError", (err) => {
    console.log("prgoramming error");
    console.log(`error message : ${err.message}`);
    console.log("status code" , err.statusCode);
    
})


function createUser(user){
    try{
        return user.name
    }
    catch(err){
        appEvent.emit("programmingError" , err)
    }
}

createUser(undefined);
console.log(appEvent)
console.log("Will this run?")