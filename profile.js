// profile.js - my profile card
const fullName = "Ano Tkhilaishvili"
const cityName = "Tbilisi"
let profession = "Lab Technician"
let currentAge = 25
const isMarried = false
const isStudent = true
let completedLectures = 2

// profession changed during new course 
profession = "front-end developer"
// completedLectures increased after attending another lecture
completedLectures = completedLectures + 1

console.log(`fullName: ${typeof fullName}`)
console.log(`cityName: ${typeof cityName}`)
console.log(`profession: ${typeof profession}`)
console.log(`currentAge: ${typeof currentAge}`)
console.log(`completedLectures: ${typeof completedLectures}`)
console.log(`isMarried: ${typeof isMarried}`)
console.log(`isStudent: ${typeof isStudent}`)


console.log(`Hi, I am ${fullName}. 
 I am ${currentAge} years old. 
 I live in ${cityName}. 
 I am a ${profession}. 
 I have completed ${completedLectures} lectures. 
 I am ${isMarried ? "married" : "not married"} 
 and I am ${isStudent ? "a student" : "not a student"}.`)
