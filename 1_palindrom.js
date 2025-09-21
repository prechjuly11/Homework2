//Exercise 1: Palindrome Function
//Objective: Check if the given string is Palindrome

const isPalindrome = (str) => {

  //change the string to lowercase
  str = str.toLowerCase();
  
  //remove all non-alphanumeric characters using regex
  str = str.replace(/[^a-z0-9]/g, '');
  
  //compare the given string with its reverse and return true or false value
  return str === str.split('').reverse().join('');
}

module.exports = { isPalindrome };
