let button = document.getElementById("btn");

button.addEventListener("click", function () {

    let name = document.getElementById("name").value;
    let age = document.getElementById("age").value;
    let course = document.getElementById("course").value;

    if (name === "" || age === "" || course === "") {
        alert("Please fill all fields.");
        return;
    }

    document.getElementById("studentName").innerText = name;
    document.getElementById("studentAge").innerText = age;
    document.getElementById("studentCourse").innerText = course;

    document.getElementById("card").style.display = "block";

    document.getElementById("name").value = "";
    document.getElementById("age").value = "";
    document.getElementById("course").value = "";

});
