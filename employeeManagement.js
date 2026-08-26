const readline = require("readline/promises");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});


async function main() {

    // Take employee information

    let name = await rl.question("Enter Employee Name: ");

    let age = Number(
        await rl.question("Enter Employee Age: ")
    );

    let department = await rl.question(
        "Enter Department: "
    );

    let salary = Number(
        await rl.question("Enter Salary: ")
    );

    let skillsInput = await rl.question(
        "Enter Skills (separated by comma): "
    );


    // Convert skills into array

    let skills = skillsInput.split(",").map(skill => skill.trim());


    // Create Employee Object

    let employee = {
        name: name,
        age: age,
        department: department,
        salary: salary,
        skills: skills
    };


    // Print Employee Information

    console.log("\n----- Employee Information -----");

    console.log("Name:", employee.name);
    console.log("Age:", employee.age);
    console.log("Department:", employee.department);
    console.log("Salary: ₹" + employee.salary);
    console.log("Skills:", employee.skills.join(", "));


    rl.close();
}

main();
