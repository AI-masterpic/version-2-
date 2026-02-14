// 1 задача

let a = "Neo";
let b = "Smith";

[a, b] = [b, a];

console.log(a);
console.log(b);

// 2 задача
function isEven(num) {
  return num % 2 === 0;
}
console.log(isEven(2));
console.log(isEven(3));

// 3 задача

function sumTo(n) {
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum += i;
  }
  return sum;
}

alert(sumTo(100));

// let i = 0;
// while (i < 10) {
//   console.log(i);
//   i++;
// }

// 4 задача
function reverseString(str) {
  return str.split("").reverse().join("");
}
reverseString("hello");
console.log(reverseString("hello"));

// 5 задача
function filterEven(arr) {
  return arr.filter((item) => item % 2 === 0);
}
filterEven([1, 2, 3, 4, 5, 6, 7, 8, 9]);

// 6 задача

function celsiusToFahrenheit(c) {
  return (c * 9) / 5 + 32;
}

function fahrenheitToCelsius(f) {
  return ((f - 32) * 5) / 9;
}

console.log(celsiusToFahrenheit(2));
console.log(fahrenheitToCelsius(42));

// 7 задача

function isPalindrome(str) {
  const plndrm = str.toLowerCase().replaceAll(" ", "");
  const reverse = plndrm.split("").reverse().join("");
  return plndrm === reverse;
}

console.log(isPalindrome("Race car"));
console.log(isPalindrome("Hello"));

// 8 задача

function sumArray(arr) {
  let sum = 0;

  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  return sum;
}

console.log(sumArray([1, 2, 3, 4, 5, 6]));

// 9 задача
function longestWord(words) {
  let str = "";

  for (const value of words) {
    if (value.length > str.length) {
      str = value;
    }
  }
  return str;
}
console.log(longestWord(["apple", "banana", "kiwi"]));

// 10 задача

function countProps(obj) {
  let count = 0;

  for (let key in obj) {
    if (obj.hasOwnProperty(key)) {
      count++;
    }
  }
  return count;
}
const obj = { a: 1, b: 2, c: 3 };
console.log(countProps({ a: 1, b: 2, c: 3 }));

// 11 задача

function printTo(n) {
  let i = 1;

  while (i <= n) {
    console.log(i);
    i++;
  }
}

printTo(5)
console.log(printTo);


// 12 задача

function manualFindIndex(arr, value) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === value) {
      return i;
    }
  }

  return undefined;
}

console.log(manualFindIndex([1, 2, 3], 2));
