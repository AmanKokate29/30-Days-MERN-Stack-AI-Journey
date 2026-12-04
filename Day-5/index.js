fetch("https://jsonplaceholder.typicode.com/users/1")
    .then(response => {
        return response.json();
    })
    .then(data => {
        console.log("User Details:");
        console.log(data);
        console.log("Name:", data.name);
        console.log("Email:", data.email);
    })
    .catch(error => {
        console.log("Error:", error);
    });