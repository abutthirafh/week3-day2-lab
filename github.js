
// Create an asynchronous function.
async function getGitHubProfile() {

    try {

        // Replace this with your actual GitHub username.
        const username = "abutthirafh";

        // Create the GitHub API URL.
        const url = `https://api.github.com/users/${username}`;

        // Fetch the GitHub profile.
        const response = await fetch(url);

        // Check whether the request succeeded.
        if (!response.ok) {

            throw new Error(`GitHub API error: ${response.status}`);

        }

        // Convert the response into JavaScript data.
        const profile = await response.json();

        // Print the username.
        console.log("GitHub username: " + profile.login);

        // Print the number of public repositories.
        console.log(
            "Public repositories: " + profile.public_repos
        );

    } catch (error) {

        // Handle errors without crashing.
        console.log("Unable to fetch GitHub profile.");
        console.log("Reason: " + error.message);

    }

}


// Run the function.
await getGitHubProfile();
