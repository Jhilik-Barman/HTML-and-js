const readline = require("readline/promises");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});


// Function to calculate grade
function calculateGrade(average) {

    if (average >= 80) {
        return "A";
    }
    else if (average >= 60) {
        return "B";
    }
    else if (average >= 50) {
        return "C";
    }
    else if (average >= 40) {
        return "D";
    }
    else {
        return "F";
    }
}


async function main() {

    let students = [];

    // Number of students

    let numberOfStudents = Number(
        await rl.question("Enter number of students: ")
    );


    // Take student details

    for (let i = 0; i < numberOfStudents; i++) {

        console.log(`\nStudent ${i + 1}`);

        let name = await rl.question(
            "Enter Student Name: "
        );

        let mark1 = Number(
            await rl.question("Enter Subject 1 Marks: ")
        );

        let mark2 = Number(
            await rl.question("Enter Subject 2 Marks: ")
        );

        let mark3 = Number(
            await rl.question("Enter Subject 3 Marks: ")
        );


        // Create student object

        let student = {
            name: name,
            marks: [mark1, mark2, mark3]
        };


        students.push(student);
    }


    // Calculate result for each student

    console.log("\n========== STUDENT RESULTS ==========");


    students.forEach(student => {

        // Calculate Total

        let total = student.marks.reduce(
            (sum, mark) => sum + mark,
            0
        );


        // Calculate Average

        let average =
            total / student.marks.length;


        // Calculate Grade

        let grade =
            calculateGrade(average);


        console.log("\nName:", student.name);

        console.log(
            "Marks:",
            student.marks
        );

        console.log(
            "Total:",
            total
        );

        console.log(
            "Average:",
            average.toFixed(2)
        );

        console.log(
            "Grade:",
            grade
        );

        console.log("-----------------------------");

    });


    rl.close();
}

main();