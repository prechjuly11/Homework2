//Exercise 3: Create Person Function

function createPerson(name, age) {
  //check input validation of name and age
  if (typeof name !== 'string' || name.trim() === '' || !Number.isInteger(age) || age < 0) {
    return null;
  }

  //trim the name using trim
  name = name.trim();

  //create person object
  const person = {
    name,
    age,
    //introduce properties
    introduce() { 
      return `Hi, I'm ${this.name} and I'm ${this.age} years old.`;
    }
  };

  return person;
}

module.exports = createPerson;