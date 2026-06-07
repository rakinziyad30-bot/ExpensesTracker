let person = JSON.parse(localStorage.getItem("person")) || [];

function login() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if(username === "" || password === ""){
        alert("Dont leave the field empty");
        return;
    }
    let searchUser = person.find(
        person => 
            person.username === username &&
            person.password === password
    );

    if(searchUser){
        localStorage.setItem("nowUser", username);
        window.location.href = "tracker.html";
    } else {
        alert("Account not existed");
    }
}

function regist() {  
    window.location.href = "register.html";
}
