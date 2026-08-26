const readline = require("readline/promises");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

async function main() {

    // Take input from user

    let name = await rl.question("Enter your name: ");

    let age = Number(
        await rl.question("Enter your age: ")
    );

    let salary = Number(
        await rl.question("Enter your salary: ")
    );

    let isEmployeeInput =
        await rl.question("Are you an employee? (true/false): ");

    let isEmployee =
        isEmployeeInput.toLowerCase() === "true";


    // Print value and datatype

    console.log("\n----- Data Type Investigation -----");

    console.log("Name:", name);
    console.log("Data Type:", typeof name);

    console.log("\nAge:", age);
    console.log("Data Type:", typeof age);

    console.log("\nSalary:", salary);
    console.log("Data Type:", typeof salary);

    console.log("\nIs Employee:", isEmployee);
    console.log("Data Type:", typeof isEmployee);


    rl.close();
}

main();