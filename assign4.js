let loadBtn = document.getElementById("loadBtn");
let userList = document.getElementById("userList");
let message = document.getElementById("message");

loadBtn.addEventListener("click", function () {

    message.innerText = "Loading...";
    userList.innerHTML = "";

    fetch("https://jsonplaceholder.typicode.com/users")
        .then(function (response) {

            if (!response.ok) {
                throw new Error("Failed to fetch data");
            }

            return response.json();
        })

        .then(function (users) {

            message.innerText = "";

            users.forEach(function (user) {

                let li = document.createElement("li");

                li.innerHTML = `
                    <strong>Name:</strong> ${user.name} <br>
                    <strong>Email:</strong> ${user.email} <br>
                    <strong>Phone:</strong> ${user.phone} <br>
                    <strong>Website:</strong> ${user.website}
                    <hr>
                `;

                userList.appendChild(li);

            });

        })

        .catch(function (error) {

            message.innerText = "Error: Unable to fetch users.";

        });

});