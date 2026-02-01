console.log("Hello world!");
console.error("Sai roi e oi");
console.warn("Lam lai di a");

/*const name = "supachoke";
const age = 20;
// Không nên: cộng chuỗi dễ sai 
const introduction = "Name: " + name + ",\nAge: " + age;

console.log(introduction);

const intro = `Name: "hú hú" 'khẹc khẹc' ${name},
Age: ${age}`;
console.log(intro);

console.log("%c My name is khanh", "color: red; font-size:30px;font-weight: bold");


const name = "Supachoke Sarachate";
const BirthYear = 2002;
let isStudent = true;

const Today = new Date();
const CurrentYear = Today.getFullYear();

let age = CurrentYear - BirthYear;

const me = `Name : [${name}]
Age : [${age}]
Student : [${isStudent}]`;

console.log(me);
*/

/*const age = 12;

if (age > 18) {
    console.log("You are an adult.");
}
else {
    console.log("You are a minor.");
}

const score = 9;
if (score >= 8) {
    console.log("Gioi");
}
else if (score >= 5 && score < 8) {
    console.log("Kha");
}
else {
    console.log("Yeu");
}

const score = 4;
switch (true) {
    case (score >= 8 && score <= 10):
        console.log("Gioi");
        break;
    case (score >= 6 && score < 8):
        console.log("Kha");
        break;
    case (score >= 5 && score < 6):
        console.log("Trung binh");
        break;
    default:
        console.log("Yeu");
}

for (let i = 0; i < 10; i++) {
    //if (i === 3) {
    //break;
    //}

    if (i === 3) {
        continue;
    }
    console.log("i=", i);
}

let score = 10;
while (score > 5) {
    console.log("Score =", score);
    score--;
}

let score1 = 10;
do {
    console.log("Score1 =", score1);
    score1--;
} while (score1 > 50);


function greet() {
    console.log("Hello");
}

greet();

function sum(a, b) {
    return a + b;
}

console.log("Sum =", sum("Ederson", "Moraes"));

const sumArrow = (a, b, c) => {
    console.log("Run before");
    if (typeof a !== 'number') {
        console.log("a is not a number");
        return 0;
    }
    console.log("Run after");
    return a + b + c;
}

console.log(sumArrow("Khanh", 10, 15));
//(function () {
//console.log("Chay ngay di");
//})();


let globalVar = "Tôi là biến toàn cục";
function show() {
    console.log(globalVar);
}
show();
console.log(globalVar);

function sayHi() {
    let name1 = "hoidanit";
    console.log("Hi " + name1);
}
sayHi();
console.log(name1);


const tinhTrungbinh = (toan, van, anh) => {
    return (toan + van + anh) / 3;
}
const XepLoai = (diemTB) => {
    if (diemTB >= 9) {
        return "Xuất sắc";
    }
    else if (diemTB >= 8 && diemTB < 9) {
        return "Giỏi";
    }
    else if (diemTB >= 6.5 && diemTB < 8) {
        return "Kha";
    }
    else if (diemTB >= 5 && diemTB < 6.5) {
        return "Trung binh";
    }
    else {
        return "Yeu";
    }
}
let Toan = 8;
let Van = 7.5;
let Anh = 9;

let diemTB = tinhTrungbinh(Toan, Van, Anh);

console.log(`Điểm trung bình: ${diemTB}
Xếp loại: ${XepLoai(diemTB)}`);


const other = ["John", "Doe", 25, [1, 2, 3], "supachoke", "sarachate"];

for (let i = 0; i < other.length; i++) {
    console.log("i = ", i, "Value =", other[i]);
}
console.log("-----");
for (let i = 1; i <= other.length; i++) {
    console.log("i = ", i, "Value =", other[i - 1]);
}

other.forEach((value, index) => {
    console.log("index =", index, "Value =", value)
});

const scores = [9, 7.5, 8, 6, 5];

//scores.forEach((value, index) => {
//    console.log("index =", index, "Value =", value)
//});

const score1 = scores.map((elements, index1) => {
    return elements * 2;
});

console.log("Scores =", scores);
console.log("score1 =", score1);

const age = [12, 18, 20, 25, 30, 15, 17];

const agex2 = age.map((element, index) => {
    return element * 2;
})

const ageAbove18 = age.filter((element, index) => {
    return element > 18;
});

console.log("age =", age);
console.log("agex2 =", agex2);
console.log("ageAbove18 =", ageAbove18);


const sv1 = {
    score: 9,
    Name: "Supachoke",
    age: 20,
    address: {
        city: "Bangkok",
        country: "Thailand"
    }
}

const sv2 = {
    score: 7.5,
    Name: "Doe",
    age: 20,
    address: {
        city: "Chiang Mai",
        country: "Thailand"
    }
}

const sv3 = {
    score: 5,
    Name: "David",
    age: 20,
    address: {
        city: "Phuket",
        country: "Thailand"
    }
}

const sinhvien = [sv1, sv2, sv3];

sinhvien.forEach((sv, index) => {
    console.log("Sinh vien thu ", index + 1, "name: ", sv.Name);
});

for (let key in sv1) {
    console.log(key, sv1[key]);
}

for (let value of Object.values(sv1)) {
    console.log(value);
}

for (let [key, value] of Object.entries(sv1)) {
    console.log(key, value);
}
*/

const shirt = {
    name1: "Polo",
    size: "M",
    color: "Red",
    price: 350000,
    inStock: true
}

const shoes = {
    name1: "Nike Airforce 1",
    size: 42,
    color: "White",
    price: 2500000,
    inStock: false
}

const laptop = {
    name1: "MacBook Pro",
    size: "13 inch",
    color: "Silver",
    price: 15000000,
    inStock: true
}

const trousers = {
    name1: "Jeans",
    size: "32",
    color: "Blue",
    price: 500000,
    inStock: true
}

const lamp = {
    name1: "Desk Lamp",
    size: "Medium",
    color: "Black",
    price: 200000,
    inStock: false
}

const products = [shirt, shoes, laptop, trousers, lamp];

console.log(shirt.name1);
console.log("-------")

products.forEach((product, index) => {
    console.log("Product original ", index + 1, ": ", product);
});
console.log("-------")
const product2 = [shirt, {
    name1: "Nike Airforce 1",
    size: 42,
    color: "White",
    price: 150,
    inStock: false
}, laptop, trousers, lamp];

product2.forEach((product, index) => {
    console.log("Product change", index + 1, ": ", product);
});
console.log("-------")

products.push({
    name1: "Smartphone",
    size: "6 inch",
    color: "Black",
    price: 7000000,
    inStock: true
});

products.forEach((product, index) => {
    console.log("Product ", index + 1, ": ", product);
});

console.log("-------")

products.pop();
products.forEach((product, index) => {
    console.log("Product ", index + 1, ": ", product);
});
console.log("-------")

products.forEach((product, index) => {
    console.log("Product ", index + 1, " Name: ", product.name1);
});
console.log("-------")
const prices = products.map((product) => {
    return product.price;
});

console.log("Prices: ", prices);

console.log("-------")

const inStockProducts = products.filter((product) => {
    return product.inStock === true;
});

console.log("In Stock Products: ", inStockProducts);
console.log("-------")

for (let [key, value] of Object.entries(products[0])) {
    console.log(key, ":", value);
}

