/** Problem 05 - ( PH Email Generator )  */
var students = { name: "Jhankar", roll: 1014, department: ".cse" };

let sub = '';
for (let student in students) {
    let test = students[student];
    sub = sub + test;
}
let result = `${sub}@ph.ac.bd`.toLowerCase();

console.log(result)
