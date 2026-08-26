const readline = require("readline/promises");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

async function calculateTotal(price, quantity, discount) {

    let subtotal = price * quantity;

    let discountAmount = subtotal * discount / 100;

    let finalAmount = subtotal - discountAmount;

    console.log("\n----- Shopping Cart -----");

    console.log("Price:", price);
    console.log("Quantity:", quantity);
    console.log("Discount:", discount + "%");

    console.log("Subtotal:", subtotal);
    console.log("Discount Amount:", discountAmount);
    console.log("Final Amount:", finalAmount);
}


async function main() {

    let price = Number(
        await rl.question("Enter Price: ")
    );

    let quantity = Number(
        await rl.question("Enter Quantity: ")
    );

    let discount = Number(
        await rl.question("Enter Discount (%): ")
    );


    await calculateTotal(
        price,
        quantity,
        discount
    );

    rl.close();
}

main();