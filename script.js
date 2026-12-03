const number = [ 10, 20, 30, 40, 50];
const result = number.slice(1,4);
console.log(result);
console.log(number);




const numbers = [10, 20, 30 ,40 ,50];

numbers.splice(1,2);
console.log(numbers);


const number1 = [10, 20 ,40, 50 ];
number1.splice(2, 0, 30);
console.log(number1);


const number2 = [ 10, 20, 30, 40, 50,];

number2.splice(1, 2, 100, 200);
console.log(number2);



const number3 = [5, 10, 15, 20, 25];

number3.splice(1, 2, 100, 200);
console.log(number3);


const car = ["bmw", "benz" , "toyota" , "prosche" ,
     "perid"];
     console.log(car.indexOf("prosche"));
     console.log(car.indexOf("bmw"));
     console.log(car.indexOf("Audi"));



const game = ["GTA" , "RDR2" , "Mincraft" , "Pubg"];

console.log(game.includes("GTA"));
console.log(game.includes("fifa"));
console.log(game.includes("Mincraft"));

const numbers1 = [5, 10, 15, 20, 25];

const result1 = 
numbers1.find(function(number) {
    return number > 20;
});
console.log(result1);


