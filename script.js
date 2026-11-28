function watch( brand, color, price) {
    this.brand = brand;
    this.color = color;
    this.price = price;
}

const watch1 = new watch("rolex" , "red" , 200)
const watch2 = new watch("clin" , "black" , 190)

console.log(watch1.brand);
console.log(watch2.price)