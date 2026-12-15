

  //  A helper function that makes the program wait.
  // It receives time in milliseconds.
function wait(milliseconds) {

    return new Promise((resolve) => {

        setTimeout(resolve, milliseconds);

    });

}


// Create an asynchronous transfer function.
async function transfer(amount) {

    // Check whether the amount is above ₦100,000.
    if (amount > 100000) {

        // Throw an error if the amount is too high.
        throw new Error("Transfer amount cannot exceed ₦100,000.");

    }

    // Print Sending.
    console.log("Sending");

    // Wait for two seconds.
    await wait(2000);

    // Print Complete.
    console.log("Complete");

}


// Call the transfer function inside try and catch.
try {

    await transfer(150000);

} catch (error) {

    // Print a friendly error message.
    console.log("Transfer failed: " + error.message);

}
