/** Problem -01 ( Divide the Asset ) */
var area = 1000;
var result = area / 2;
console.log(result);




/** Problem -02 ( Cycle or Laptop ) */
var money = 45000;

if (money >= 25000) {
    console.log('Laptop')
}
else if (money >= 10000) {
    console.log('Cycle')
}
else {
    console.log('Chocolate ')
}




/** Problem -03 ( Medicine Planner ) */
var lastDay = 21;

if (lastDay <= 3 || lastDay > 30) {
    console.log("Value of lastDay must be between 4 and 30");
}
else {
    for (let day = 1; day <= lastDay; day++) {
        if (day % 3 === 0) {
            console.log(`${day} - medicine`)
        } else {
            console.log(`${day} - rest`)
        }
    }
}





/** Problem 04 - (Delete / Store) */
var fileName = "pdfData.jpg";

if (fileName.startsWith("#") || fileName.endsWith(".pdf") || fileName.endsWith(".docx")) {
    console.log('Store');
}
else {
    console.log('Delete');
}






/** Problem 05 - ( PH Email Generator )  */
var students = { name: "Jhankar", roll: 1014, department: ".cse" };

let sub = '';
for (let student in students) {
    let test = students[student];
    sub = sub + test;
}
let result = `${sub}@ph.ac.bd`.toLowerCase();
console.log(result)








/** Problem 06 :  (Current Salary )  */
const startingSalary = 15000;
const experience = 3;

// calculation
let currentSalary = startingSalary;

for (let i = 1; i <= experience; i++) {
    currentSalary = currentSalary * 1.05;
};

currentSalary = currentSalary.toFixed(2);

console.log(currentSalary);
