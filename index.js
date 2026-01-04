// Test data
const animals = ['cheetah', 'dog', 'cat', 'dodobird', 'bear', 'dolphin'];
const numbers = [22, 15, 1114, 416, 37, 4];
const alumni = [
  { name: 'Ana', job: 'UBS', language: 'JavaScript', age: 24 },
  { name: 'Stephanie', job: 'JPMorgan', language: 'JavaScript', age: 25 },
  { name: 'Devonte', job: 'SqaureSpace', language: 'JavaScript', age: 27 },
  { name: 'Cielo', job: 'NYT', language: 'JavaScript', age: 25 },
  { name: 'Randy', job: 'Palo Alto', language: 'JavaScript', age: 23 },
  { name: 'Azim', job: ' UBS', language: 'JavaScript', age: 25 },
  { name: 'Melissa', job: 'NYT', language: 'JavaScript', age: 27 },
];

// Questions 1-7 (using animals array)

const pluralize = (animals) =>  animals.map((animal) => animal + 's')

const uppercase = (animals) => animals.map((animal) => animal.slice(0,1).toUpperCase() + animal.slice(1));

const longWords = (animals) => animals.filter((animal) => animal.length > 3) 

const oddLength = (animals) =>  animals.filter((animal) => animal.length % 2 !== 0)

const longToShort = (animals) =>  animals.sort((a,b) => b.length - a.length)

const noVowel = (animals) =>  animals.map((animal) => animal.replace(/[aeiou]/gi, "x"))
// console.log(noVowel("hiabcd"))

const allFour = (animals) =>  animals.every((animal) => animal.length === 4);


// Questions 8-9 (using numbers array)

const sum = (numbers) => numbers.reduce((accumulator, currValue) => {
    return accumulator + currValue
}, 0);

const evenNumbers = (numbers) => numbers.filter((number) => number % 2 === 0);


// Questions 10-15 (using alumni array)

const oddJob = (alumni) => {
    return alumni.filter((s) => s.job.length % 2 === 1)
               
}

const updateLanguage = (alumni) => {
return [...alumni].map((update) => ({...update,language: 'ES6'}
))
}

const orderedAlumni = (alumni) => {
    return alumni.sort((a,b) => b.age - a.age);
}

const averageAge = (alumni) => {
       const totalAge = alumni.reduce((accumulator, currValue) => currValue.age + accumulator, 0);
       let average = totalAge / alumni.length
        return Math.floor(Math.min(average));
}

const ninetiesBabies = (alumni) => {
    return alumni.filter((alumnis) => alumnis.age > 25)
}

const allUseJavaScript = (alumni) => {
    return alumni.every((alumnis) => alumnis.language === "JavaScript");
}



// Test the functions
console.log('=== Testing with animals array (Questions 1-7) ===');
console.log('1. pluralize:', pluralize(animals));
console.log('2. uppercase:', uppercase(animals));
console.log('3. longWords:', longWords(animals));
console.log('4. oddLength:', oddLength(animals));
console.log('5. longToShort:', longToShort(animals));
console.log('6. noVowel:', noVowel(animals));
console.log('7. allFour:', allFour(animals));

console.log('\n=== Testing with numbers array (Questions 8-9) ===');
console.log('8. sum:', sum(numbers));
console.log('9. evenNumbers:', evenNumbers(numbers));

console.log('\n=== Testing with alumni array (Questions 10-15) ===');
console.log('10. oddJob:', oddJob(alumni));
console.log('11. updateLanguage:', updateLanguage(alumni));
console.log('12. orderedAlumni:', orderedAlumni(alumni));
console.log('13. averageAge:', averageAge(alumni));
console.log('14. ninetiesBabies:', ninetiesBabies(alumni));
console.log('15. allUseJavaScript:', allUseJavaScript(alumni));

// Export functions for testing
module.exports = {
  pluralize,
  uppercase,
  longWords,
  oddLength,
  longToShort,
  noVowel,
  allFour,
  sum,
  evenNumbers,
  oddJob,
  updateLanguage,
  orderedAlumni,
  averageAge,
  ninetiesBabies,
  allUseJavaScript,
};
