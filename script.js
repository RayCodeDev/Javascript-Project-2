// Fonctions String
function reverseString(str) {
  return str.split('').reverse().join('');
}

function countCharacters(str) {
  return str.length;
}

function capitalizeWords(sentence) {
  return sentence
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
}

// Fonctions Array
function findMax(arr) {
  return Math.max(...arr);
}

function findMin(arr) {
  return Math.min(...arr);
}

function sumArray(arr) {
  return arr.reduce((total, num) => total + num, 0);
}

function filterArray(arr, condition) {
  return arr.filter(condition);
}

// Fonctions Mathématiques
function factorial(n) {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}

function isPrime(n) {
  if (n <= 1) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }
  return true;
}

function fibonacci(n) {
  if (n <= 0) return [];
  if (n === 1) return [0];
  const sequence = [0, 1];
  while (sequence.length < n) {
    sequence.push(sequence.at(-1) + sequence.at(-2));
  }
  return sequence;
}

// Tests rapides
console.log(reverseString("hello"));
console.log(countCharacters("bonjour"));
console.log(capitalizeWords("je suis développeur"));

console.log(findMax([3, 10, 5]));
console.log(findMin([3, 10, 5]));
console.log(sumArray([1, 2, 3, 4]));

console.log(filterArray([1, 6, 8, 3], n => n > 5));

console.log(factorial(5));
console.log(isPrime(7));
console.log(fibonacci(6));
