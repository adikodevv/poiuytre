//! SPREAD REST  операторы

//? Spread - объединение массивов

// let arr = [1, 2, 3, 4, 5];
// let arr2 = [9, 10, 11, 12];
// let copy = [...arr, 6, 7, 8, ...arr2];
// console.log(copy);

// let obj = { name: "Adi" };
// let obj2 = { year: 2007 };
// let obj3 = { ...obj, ...obj2 };
// console.log(obj3);

//? Concat - тоже массив кошуп берет

// let arr = [1, 2, 3, 4, 5];
// let arr2 = [9, 10, 11, 12];
// let res = arr.concat(arr2);
// console.log(res);

//? Rest - элементти отдельно чыгарып коёт

// let arr = [1, 2, 3, 4, 5, 6];
// const [first, second, ...thisd] = arr;
// console.log(thisd);

//? Деструктуризация

// let obj = { name: "adi", age: 18 };
// const { name, age } = obj;
// console.log(name);

// let arr = [1, 2, 3, 4, 5, 6];
// const [first, second, ...third] = arr;
// console.log(third);

//! setTimeout - таймер (бир канча секунда чыгарып берет (1секунда = 1000 mc))

// setTimeout(() => {
//   alert("hello");
// }, 5000);

// let arr = [1, 2, 3, 4, 5];
// for (let i of arr) {
//   if (i % 2 === 0) {
//     setTimeout(() => {
//       alert(i);
//     }, 5000);
//   }
// }

//! setInterval

// let count = 1;
// const timer = setInterval(() => {
//   console.log("this number", count);
//   count++;

//   if (count > 10) {
//     clearInterval(timer);
//   }
// }, 1000);



// let count = 1;
// const timer = setInterval(() => {
//   console.log("san", count);
//   count++;

//   if (count > 5) {
//     clearInterval(timer);
//   }
// }, 1000);
