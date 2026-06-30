// ===== STRING MANIPULATION FUNCTIONS =====

// 1. Reverse a String
function reverseString(str) {
  return str.split("").reverse().join("");
}
console.log(reverseString("hello")); // "olleh"
console.log(reverseString("Emmanuel")); // "leunamme"

// 2. Count Characters
function countCharacters(str) {
  return str.length;
}
console.log(countCharacters("hello")); // 5
console.log(countCharacters("Emmanuel")); // 8

// 3. Capitalize Words
function capitalizeWords(sentence) {
  return sentence
    .split(" ")
    .map(function(word) {
      return word[0].toUpperCase() + word.slice(1).toLowerCase();
    })
    .join(" ");
}
console.log(capitalizeWords("hello world")); // "Hello World"
console.log(capitalizeWords("the quick brown fox")); // "The Quick Brown Fox"


// ===== ARRAY FUNCTIONS =====

// 4. Find Maximum Value
function findMax(arr) {
  var max = arr[0];
  for (var i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }
  return max;
}
console.log(findMax([3, 7, 1, 9, 4])); // 9

// 5. Find Minimum Value
function findMin(arr) {
  var min = arr[0];
  for (var i = 1; i < arr.length; i++) {
    if (arr[i] < min) {
      min = arr[i];
    }
  }
  return min;
}
console.log(findMin([3, 7, 1, 9, 4])); // 1

// 6. Sum of Array
function sumArray(arr) {
  var sum = 0;
  for (var i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  return sum;
}
console.log(sumArray([1, 2, 3, 4, 5])); // 15

// 7. Filter Array (filters out elements based on a condition)
// Example: filter out all numbers greater than 3
function filterArray(arr, condition) {
  var filtered = [];
  for (var i = 0; i < arr.length; i++) {
    if (condition(arr[i])) {
      filtered.push(arr[i]);
    }
  }
  return filtered;
}
console.log(filterArray([1, 2, 3, 4, 5], function(n) { return n > 3; })); // [4, 5]
console.log(filterArray([1, 2, 3, 4, 5], function(n) { return n % 2 === 0; })); // [2, 4]


// ===== MATHEMATICAL FUNCTIONS =====

// 8. Factorial
function factorial(n) {
  if (n === 0 || n === 1) return 1;
  var result = 1;
  for (var i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}
console.log(factorial(5)); // 120
console.log(factorial(0)); // 1
console.log(factorial(7)); // 5040

// 9. Prime Number Check
function isPrime(n) {
  if (n < 2) return false;
  for (var i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }
  return true;
}
console.log(isPrime(7));  // true
console.log(isPrime(10)); // false
console.log(isPrime(13)); // true

// 10. Fibonacci Sequence
function fibonacci(terms) {
  var sequence = [];
  for (var i = 0; i < terms; i++) {
    if (i === 0) {
      sequence.push(0);
    } else if (i === 1) {
      sequence.push(1);
    } else {
      sequence.push(sequence[i - 1] + sequence[i - 2]);
    }
  }
  return sequence;
}
console.log(fibonacci(5));  // [0, 1, 1, 2, 3]
console.log(fibonacci(8));  // [0, 1, 1, 2, 3, 5, 8, 13]
console.log(fibonacci(10)); // [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]