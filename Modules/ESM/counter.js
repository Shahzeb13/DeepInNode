console.log("math.js is an imported modulefor app.js so it run first before app.js")

export let count = 0;

export function Increment(){
    count++;
    console.log(count)
}

Increment();

