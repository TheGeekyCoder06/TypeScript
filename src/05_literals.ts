type Direction = "left" | "right" | "up" | "down";

function move(d: Direction){
    console.log(`Moving ${d}`);
}

const d1 = "left";
move(d1); // Valid

let d2 = "forward";
// move(d2); // Error: Argument of type 'string' is not assignable to parameter of type 'Direction'

let d3 : Direction = "up";
move(d3); // Valid