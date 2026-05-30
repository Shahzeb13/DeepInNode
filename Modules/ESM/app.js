// import './counter.js'; //moduel load , executed and cached on the first import
// import "./counter.js";
// import "./counter.js";
// import {count , Increment} from './counter.js'
// console.log(count);

// Increment();
// Increment();
// console.log(count); //proof of concept live binding in esm modules

// count = 10;
// console.log(count);

// import * as counter from "./counter.js";
// console.log(counter.count);

// counter.Increment();
// console.log(counter.count);

// counter.count = 10; //importer are only observer in esm not the owner
// console.log(counter.count);

console.log("app started");
// import "./counter.js"; //proof of concept: dependecnies run before actaull code run in esm

// const isNigga = true;
// if(isNigga){
//     const math = await import("./nigga.js");
//     const math1 = await import("./nigga.js");
//     //math is cached in esm modules so it run only once 
//     console.log(math === math1)
// }
// console.log("app ended");

// global.name = "shahzeb";n
// console.log(global);
// console.log("Process objcet")
// console.log(global.process);
// console.log("buffer object")
// console.log(global.Buffer);
console.log("envc")
console.log(global.process.env)