process.on("uncaughtException", (err) => {
  console.log("🚨 NODE PROCESS LISTENER CAUGHT AN ESCAPED ERROR");
  console.log("Error name:", err.name);
  console.log("Error message:", err.message);
  console.log("Stack trace:");
  console.log(err.stack);

console.log("Closing Database connection");
console.log("closing redis services");
  console.log("Shutting down process...");
  process.exit(1);
});

function saveUser(user){

    return user.name
}   

saveUser(undefined);

console.log("prgoramming error ! this will not print")