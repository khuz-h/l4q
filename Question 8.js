function calculateHypotenuse(a , b){
    return Math.sqrt( a * a + b * b);
} 

let sideAdjacent = 9;
let sideOpposite = 12;
let hypotenuse = calculateHypotenuse(sideAdjacent,sideOpposite);

console.log("Hypotenuse =", hypotenuse);