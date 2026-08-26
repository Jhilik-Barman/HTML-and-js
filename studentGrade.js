const readline = require("readline/promises");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});


function calculateGrade(mark1, mark2, mark3, mark4, mark5) {

    let average =
        (mark1 + mark2 + mark3 + mark4 + mark5) / 5;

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

    let mark1 = Number(
        await rl.question("Enter Subject 1 Marks: ")
    );

    let mark2 = Number(
        await rl.question("Enter Subject 2 Marks: ")
    );

    let mark3 = Number(
        await rl.question("Enter Subject 3 Marks: ")
    );

    let mark4 = Number(
        await rl.question("Enter Subject 4 Marks: ")
    );

    let mark5 = Number(
        await rl.question("Enter Subject 5 Marks: ")
    );


    let average =
        (mark1 + mark2 + mark3 + mark4 + mark5) / 5;


    let grade =
        calculateGrade(
            mark1,
            mark2,
            mark3,
            mark4,
            mark5
        );


    console.log("\n----- Student Result -----");

    console.log("Subject 1:", mark1);
    console.log("Subject 2:", mark2);
    console.log("Subject 3:", mark3);
    console.log("Subject 4:", mark4);
    console.log("Subject 5:", mark5);

    console.log("Average:", average);
    console.log("Grade:", grade);


    rl.close();
}

main();