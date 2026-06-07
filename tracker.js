const nowUser = localStorage.getItem("nowUser");
let hist = JSON.parse(localStorage.getItem(`hist_${nowUser}`)) || [];
let totalInc = 0;
let totalExp = 0;
let balance = 0;

hist.forEach(item => {
    if(item.type === "income"){
        totalInc += item.nom;
    } else if(item.type === "expenses"){
        totalExp += item.nom;
    }
});
balance = totalInc - totalExp;

document.getElementById("income").innerHTML = totalInc;
document.getElementById("expenses").innerHTML = totalExp;
document.getElementById("balance").innerHTML = balance;
showHistory();

function totalIn() {
    let nom = parseFloat(document.getElementById("nom").value) || 0;
    let desc = document.getElementById("desc").value;
    let date = document.getElementById("date").value;
    
    if(nom == "" && desc == "" && date == "") {
        alert("Something is missing, please fill it correctly!");
        return;
    }; 
    totalInc += nom;
    document.getElementById("income").innerHTML = totalInc.toLocaleString("id-ID");

    balance = totalInc - totalExp;
    document.getElementById("balance").innerHTML = balance.toLocaleString("id-ID");

    hist.push({desc: desc,
               nom: nom,
               date: date,
               type: "Income"})
    localStorage.setItem(`hist_${nowUser}`, JSON.stringify(hist));
    
    clearForm();
    showHistory();
}

function totalEx() {
    let nom = parseFloat(document.getElementById("nom").value) || 0;
    let desc = document.getElementById("desc").value;
    let date = document.getElementById("date").value;

    if(nom == "" && desc == "" && date == "") {
        alert("Something is missing, please fill it correctly!");
        return;
    };

    totalExp += nom;
    document.getElementById("expenses").innerHTML = totalExp.toLocaleString("id-ID");

    balance = totalInc - totalExp;
    document.getElementById("balance").innerHTML = balance.toLocaleString("id-ID");

    hist.push({desc: desc,
               nom: nom,
               date: date,
               type: "Expenses"})
    localStorage.setItem(`hist_${nowUser}`, JSON.stringify(hist));

    clearForm();
    showHistory();
}

function showHistory() {
    let resultHTML = "";
    hist.forEach(function(sementara) {
        resultHTML +=
        `<tr>
            <td>${sementara.desc}</td>
            <td>${sementara.nom}</td>
            <td>${sementara.date}</td>
            <td>${sementara.type}</td>
        </tr>`;
    })
    document.getElementById("history").innerHTML = resultHTML;
}
     
function clearForm() {
    document.getElementById("desc").value = "";
    document.getElementById("nom").value = "";
    document.getElementById("date").value = "";
}

function logout() {
    window.location.href = "login.html";
}

function clearHistory() {
    if(!confirm("Are you willing to clear all your transaction history?")){
        return;
    }
    hist = [];
    totalInc = 0;
    totalExp = 0;
    balance = 0;

    localStorage.setItem(`hist_${nowUser}`, JSON.stringify(hist));

    document.getElementById("income").innerHTML = 0;
    document.getElementById("expenses").innerHTML = 0;
    document.getElementById("balance").innerHTML = 0;

    showHistory();
}