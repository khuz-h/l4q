let score = 90;
console.log("Type of score:", typeof score)

let student = {name: "Khuzwayo Honde",  age: 20};
console.log("Before delete:", student);
delete student.age 
console.log("After Delete:", student);

function Animal(name) {
    this.name = name;
}
let dog = new Animal("Buddy");
console.log("Dog instance of Animal is:", dog instanceof Animal);
