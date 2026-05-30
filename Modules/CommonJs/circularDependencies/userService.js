// userService.js
console.log("userService loading");

exports.serviceName = "User Service";

const emailService = require("./emailService");

exports.createUser = function createUser(name) {
    console.log("Creating user:", name);
    emailService.sendWelcomeEmail(name);
};

exports.ready = true;

console.log("userService ready");