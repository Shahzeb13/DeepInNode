import './userService.js';



// parse look for dependencies
// app.js need userService
//userSerivce need emailService
//emailService need userService

//binding part
//it binds emailservice.userReadd to userService.emailReady
//then it bind userService.emailReady to emailService.emailready
// now the binding is done;

//exectuion phase
//in app.js it sees improt for userService.js
//it goes to userService.js
//it sees import for emailService.js
// now it start executing emailService.js