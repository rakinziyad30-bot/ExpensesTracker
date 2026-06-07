const btn = document.getElementById("registButt");
let person = JSON.parse(localStorage.getItem("person")) || [];

btn.addEventListener("click", () => {
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if(username === "" || password === ""){
        alert("Dont leave the field empty");
        return;
    } else {person.push({
        username,
        password
    })};

    localStorage.setItem("person",JSON.stringify(person));

    alert("Your account has been registered");
    window.location.href = "login.html";
});