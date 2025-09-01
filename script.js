
// const age = 60;
// const price = 2000;

// if (age <= 12) {
//     console.log(' you can eat free')
// }

// else if (age >= 60) {
//     // 50% discount
//     const discount = price * 50 / 100;
//     console.log(discount);
//     const payAmount = price - discount;
//     console.log(payAmount);
// }
// else if (age >= 50) {
//     // 25%
//     const discount = price * 25 / 100;
//     console.log(discount);
//     const payAmount = price - discount;
//     console.log(payAmount);
// }

// else if (age >= 40) {
//     // 10%
//     const discount = price * 10 / 100;
//     console.log(discount);
//     const payAmount = price - discount;
//     console.log(payAmount);
// }

// else {
//     console.log(price);
// }









// const money = 3350;

// if (money > 300) {
//     console.log('bro you are rich');
// }
// else {
//     if (money > 100) {
//         console.log('tui gorib o na boro o na');
//     }
//     else {
//         if (money > 0) {
//             console.log('kola kah');
//         }
//         else {
//             console.log('tui amar bundu na');
//         }
//     }
// }





// const age = 12;
// age >= 18 ? console.log('Vote done') : console.log('sleep done');


// let price = 100;
// const Isleader = false;

// if (Isleader === true) {
//     price = 0;
// }
// else {
//     price = price * 3;
// }
// console.log(price);


// let shoppingDone = false;
// let childAllowance;

// // We don't need to explicitly specify 'shoppingDone === true'
// if (!shoppingDone) {
//     childAllowance = 10;
// } else {
//     childAllowance = 5;
// }
// console.log(childAllowance);



// let num = 0;
// while (num < 5, num++) {
//     console.log('loooping', num);
// };



// const friends = ['balam', 'kalam', 'salam'];

// console.log(friends.includes('salam'));

// if (friends.includes('salam')) {
//     console.log('toke aj ke kubabu');
// }

// let name1 = 'sajib';
// let name2 = ' sajib2';
// let name3 = ' sajib23';

// let fullName = name1.concat(name2, name3);
// console.log(fullName);


// const a = ["Wind", "Water", "Fire"];
// console.log(a.join("+ "));


// const sub = 'test';
// const sub2 = 'test';

// if (sub.toLowerCase() === sub2.toLowerCase()) {
//     console.log('pani kahn');
// }
// else {
//     console.log('dud kha');
// }


// const adress = "andorKilla";
// const part = adress.slice(2, 6);

// console.log(part);
// console.log(adress);


// const sentense = [
//     ['a', 'b', 'c'],
//     ['a', 'b', 'c'],
//     ['a', 'b', 'c']
// ];

// const test = sentense.join('-');
// console.log(test);


// const test = 'i am web developer dev';

// let reverse = '';
// for (const one of test) {
//     reverse = reverse + one;
//     console.log(reverse);
// }



// const test = 'i am web developer dev';

// let full = '';
// for (let i = 0; i < test.length; i++) {
//     let test2 = test[i];
//     full = test2 + full;
// };
// console.log(full);


// const test = 'i am web developer dev';

// let test2 = test.split('').reverse().join('');
// console.log(test2);


// const person = {
//     name: 'sajib',
//     age: 25,
//     profession: 'development',
//     salary: 25000,
//     married: true,
//     'fav-place': ['bandorbon', 'saintmartin', 'coxbazar']
// };

// const test = Object.keys(person);
// const test2 = Object.values(person);
// console.log(test2);


// const college = {
//     name: 'vnc',
//     class: ['11', '12'],
//     event: ['scient fair', 'bijoy Dibos', '21 Feb'],
//     unique: {
//         color: 'blue',
//         girls: '20',
//         girlsHair: 'white'
//     }
// }


const mobile = {
    color: 'red',
    price: 2500,
    camera: '25mp',
    condition: 'new'
};

// for (let prop in mobile) {
//     console.log(prop, ":", mobile[prop]);
// }

let test = Object.keys(mobile);
// console.log(test);

for (let one of test) {
    console.log(one, mobile[one])
}