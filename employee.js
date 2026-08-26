const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter Employee Name: ", function(employeeName) {

    rl.question("Enter Basic Salary: ", function(inputSalary) {

        let basicSalary = Number(inputSalary);

        let hra = basicSalary * 20 / 100;

        let da = basicSalary * 10 / 100;

        let grossSalary = basicSalary + hra + da;

        let tax = grossSalary * 5 / 100;

        let finalSalary = grossSalary - tax;


        console.log("\n----- Employee Salary Details -----");

        console.log("Employee Name:", employeeName);
        console.log("Basic Salary:", basicSalary);
        console.log("HRA:", hra);
        console.log("DA:", da);
        console.log("Gross Salary:", grossSalary);
        console.log("Tax:", tax);
        console.log("Final Salary:", finalSalary);


        rl.close();
    });

});