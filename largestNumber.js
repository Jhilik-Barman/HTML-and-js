const readline = require("readline/promises");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});


async function main() {

    let numbers = [];

    // Take 5 numbers as input

    for (let i = 0; i < 5; i++) {

        let number = Number(
            await rl.question(`Enter Number ${i + 1}: `)
        );

        numbers.push(number);
    }


    // Assume first number is the largest

    let largest = numbers[0];


    // Compare all numbers

    for (let i = 1; i < numbers.length; i++) {

        if (numbers[i] > largest) {

            largest = numbers[i];

        }
    }


    console.log("\n----- Result -----");

    console.log("Numbers:", numbers);
    console.log("Largest Number:", largest);


    rl.close();
}

main();