
/*
  Create an asynchronous function
  to fetch users from an API.
*/
async function getUsers() {

    try {

        // API address.
        const url = "https://jsonplaceholder.typicode.com/user"; // The correct endpoint is "https://jsonplaceholder.typicode.com/users" (with an 's' at the end).

        // Send a request to the API.
        const response = await fetch(url);

        // Check whether the server returned a successful response.
        if (!response.ok) {

            throw new Error(`API request failed: ${response.status}`);

        }

        // Convert the response into JavaScript data.
        const users = await response.json();

        // Print the number of users returned.
        console.log(`Total users: ${users.length}`);

        // Print each user's name and city.
        users.forEach((user) => {

            console.log(`Name: ${user.name}`);
            console.log(`City: ${user.address.city}`);

            console.log("--------------------");

        });

    } catch (error) {

        // Handle API and network errors.
        console.log("Unable to fetch users.");
        console.log("Reason: " + error.message);

    }

}


// Run the function.
await getUsers();
