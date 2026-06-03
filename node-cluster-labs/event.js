console.log("Event Emitter Lab")

// events-lab.js
const EventEmitter = require("events");

const myEmitter = new EventEmitter();

myEmitter.on("userCreated", (user) => {
  console.log("Listener 1: User created:", user.name);
});

myEmitter.on("userCreated", (user) => {
  console.log("Listener 2: Send welcome email to:", user.email);
});

myEmitter.on("userStored" , (user) => {
    console.log(`${user.name} record stored in database`);
})

console.log("Before emit");


const newUser = {
name: "shahzeb",
"email" : "xyz@gmail.com"
}
myEmitter.emit("userCreated", newUser);
myEmitter.emit("userStored" ,newUser);

console.log("After emit");