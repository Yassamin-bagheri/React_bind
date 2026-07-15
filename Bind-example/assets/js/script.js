let c1 = {
  x: 5,
  y: 10,
};

let c2 = {
  x: 75,
  y: 235,
};

function printCordinates() {
//   console.log(this);

    console.log(this.x + ", " + this.y);
}

window.x = 65;
window.y = 100;
// let c1_func = printCordinates.bind(c1);
// let c2_func = printCordinates.bind(c2);

// c1_func();
// c2_func();

printCordinates() // undefined, undefined
