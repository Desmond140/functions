// Function 1: 10% tax on an amount
function calculateTax(amount) {
  return amount * 0.10;
}

// Function 2: convert a string to uppercase
function convertToUpperCase(text) {
  return text.toUpperCase();
}

// Function 3: return the larger of two numbers
function findMaximum(num1, num2) {
  return num1 > num2 ? num1 : num2;
}

// Function 4: check whether a string is a palindrome
function isPalindrome(word) {
  const reversed = word.split('').reverse().join('');
  return word === reversed;
}

// Function 5: price after applying a percentage discount
function calculateDiscountedPrice(originalPrice, discountPercentage) {
  return originalPrice - (originalPrice * discountPercentage / 100);
}
// This is required for the test to function properly  
module.exports = { calculateTax, convertToUpperCase, findMaximum, isPalindrome, calculateDiscountedPrice };