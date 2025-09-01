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
