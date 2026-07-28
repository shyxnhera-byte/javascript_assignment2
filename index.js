//part 1 ; objects
//Create a student object with name, age, course score isRegistered
const student = {
    name: "Shayne Hera",
    age: 18,
    course: "Software Development",
    score: 78,
    isRegistered: true,
};
//Print name
console.log("Student Name: " + student.name);
//Print course
console.log("Course: " + student.course);
//Print all details
console.log(student);
//print passed or fail
if (student.score >= 50)
{console.log("Passed")}
else {console.log("Failed")}
console.log(student.score)
console.log("\n---------------------\n");

//part2 ; arrays
//create an array of five student names
let studentNames = [
    "Jesse ",
    "Ann ",
    "Kelvin ",
    "Sydney ",
    "Sam "                  
]
console.log(studentNames)
//Print first and last
console.log("First: "+studentNames[0]);
console.log("Last: " + studentNames[4]) //(studentNames[studentNames.length - 1])
//Add one student
studentNames.push("Reagan")
console.log(studentNames)
//Remove first
studentNames.shift()
console.log(studentNames)
//loop through all names
studentNames.forEach(name => {
    console.log(name)
});

console.log("\n-----------------\n")
//part3 : arrays of objects
//create an arrayof student objects with name and score
const studentRecords = [
    {name:"Ann" , score:78},
    {name:"Kelvin" , score:56},
    {name:"Sydney" , score:65},
    {name:"Sam" , score:89},
    {name:"Reagan" , score:39}
]
//loop and display name,score, pass/fail
console.log("Student records; ");
for (const record of studentRecords) {
    /*
    if (record.score >= 50){console.log("Pass")}
    else {console.log("Fail")}
    */
   const result = record.score >= 50 ? "Pass" : "Fail"
console.log(` Name: ${record.name} , Score: ${record.score} , Result: ${result}`)
}

console.log("\n---------------\n")
//part 4 ; classes
