const readline = require("readline/promises");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});


async function main() {

    let prices = [];

    // Number of prices

    let numberOfPrices = Number(
        await rl.question("Enter number of prices: ")
    );


    // Take prices as input

    for (let i = 0; i < numberOfPrices; i++) {

        let price = Number(
            await rl.question(`Enter Price ${i + 1}: `)
        );

        prices.push(price);
    }


    // 1. filter()
    // Find prices above ₹1000

    let filteredPrices = prices.filter(
        price => price > 1000
    );


    // 2. map()
    // Apply 10% discount

    let discountedPrices = filteredPrices.map(
        price => price - (price * 10 / 100)
    );


    // 3. reduce()
    // Calculate final total

    let finalTotal = discountedPrices.reduce(
        (total, price) => total + price,
        0
    );


    // Display result

    console.log("\n----- Price Calculation -----");

    console.log("Original Prices:", prices);

    console.log(
        "Prices Above ₹1000:",
        filteredPrices
    );

    console.log(
        "After 10% Discount:",
        discountedPrices
    );

    console.log(
        "Final Total: ₹" + finalTotal
    );


    rl.close();
}

main();