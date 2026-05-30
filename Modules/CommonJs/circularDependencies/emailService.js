// emailService.js
console.log("emailService loading");

exports.serviceName = "Email Service";

const userService = require("./userService");

console.log("Inside emailService, userService.serviceName:", userService.serviceName);
console.log("Inside emailService, userService.ready:", userService.ready);

exports.sendWelcomeEmail = function sendWelcomeEmail(name) {
  console.log("Sending welcome email to:", name);
};

exports.ready = true;

console.log("emailService ready");