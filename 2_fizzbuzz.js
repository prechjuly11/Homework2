//Exercise 2: fizzbuzz
//Objective: check divisibility in the range of number. If the number is divisibled by 3 return "fizz", and divisibled by 5 return "buzz"
//           if the number divisible by both 3 and 5, it will return "fizzbuzz".


const fizzbuzz = (start, end) => {

    //check array validity, if true, return an empty array
    if (start > end) return [];

    //assign an empty array
    let result = [];

    //loop from start to end
    for (let i = start; i <= end; i++) {

        //check if the number is divisibled by 3 and 5
        if (i % 3 === 0 && i % 5 === 0) {
            result.push('fizzbuzz');
        }
        //check if the number is divisibled by 3
        else if (i % 3 === 0) {
            result.push('fizz');
        } 
        //check if the number is divisibled by 5
        else if (i % 5 === 0) {
            result.push('buzz');
        } 
        //return the number back to array if the number is not divisible by 3 or 5
        else {
            result.push(i);
        }
    }
    //return the array
    return result;
}

module.exports = { fizzbuzz };