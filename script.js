function logger () {
    console.log('My name is milad');
}
// calling / runnig / invoking function
logger();
logger();
logger();

function fruitProcessor(apples,oranges) {
    const juice = `juice with ${apples} apples and ${oranges} oranges.`;
    return juice; 
}

const applejuice = fruitProcessor(5,0);
console.log(applejuice)

const appleOrangjuice = fruitProcessor(2, 4);
console.log(appleOrangjuice);

const num = Number('23');

 






function calcAge1(birthyeah) {
    return 2037 - birthyeah ;
} 


const Age1 = calcAge1(1991);
console.log(Age1);

const calcAge2 = function(birthyeah) {
    return 2037 -birthyeah;
}

const age2 = calcAge2(1991);

console.log(Age1, age2);






const calcAge3 = birthyeah => 2037 - birthyeah;
const age3 = calcAge3(1991);
console.log(age3);


const year = (birthyeah,firstName)
=> {
    const age = 2037 - birthyeah;
    const retirement = 65 - age;
    // return retirement;
    return `${firstName} retires is ${retirement}
    years`;
}
console.log(year(1991, 'milad'));
console.log(year(1980, 'ali'));