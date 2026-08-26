const readline = require("readline/promises");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});


async function main() {

    let employees = [];

    // Take number of employees

    let numberOfEmployees = Number(
        await rl.question("Enter number of employees: ")
    );


    // Take employee details

    for (let i = 0; i < numberOfEmployees; i++) {

        let name = await rl.question(
            `Enter Employee ${i + 1} Name: `
        );

        let salary = Number(
            await rl.question(
                `Enter ${name}'s Salary: `
            )
        );

        employees.push({
            name: name,
            salary: salary
        });
    }


    // Assume first employee has the highest salary

    let highestPaid = employees[0];


    // Compare salaries

    for (let i = 1; i < employees.length; i++) {

        if (employees[i].salary > highestPaid.salary) {

            highestPaid = employees[i];

        }
    }


    // Display result

    console.log("\n----- Employee Details -----");

    console.log(employees);


    console.log("\n----- Highest Paid Employee -----");

    console.log("Name:", highestPaid.name);
    console.log("Salary: ₹" + highestPaid.salary);


    rl.close();
}

main();