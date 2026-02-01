console.log('1.Bắt đầu');

// console.log('1');
// setTimeout(() => {
//     console.log('2');
// }, 5 * 1000);
// console.log('3');

/*const myPromise = () => {
    return new Promise((resolve, reject) => {
        console.log("2.Bắt đầu trong Promise");
        setTimeout(() => {
            resolve('4.Tác vụ hoàn thành sau 3 giây');
        }, 3 * 1000);
    });
}

myPromise().then((message) => {
    console.log(message);
});

console.log('3.Kết thúc');


// fetch => raw data (Response) => object

const response = fetch('http://localhost:8000/users')

const d = response.then(res => res.json())
    .then(data => console.log(data));
console.log(d);
*/

const dosomething = () => {

    const a = 10, b = 0;

    if (b === 0) {
        throw new Error('b không được bằng 0');
    }
    return a / b;
}

try {
    dosomething();
} catch (error) {
    console.log('Có lỗi xảy ra: ' + error.message);
} finally {
    console.log('Cuối cùng luôn được thực thi');
}
