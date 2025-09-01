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