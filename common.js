// id-> input value
function getValueFromInput(id){
    let input=document.getElementById(id)
    let value=input.value
    return value
}

// id-> balance

function getBalance(){
    let balanceElement = document.getElementById("balance");
    let balance=balanceElement.innerText
    console.log("Current Balance", Number(balance))
    return Number(balance)
}


//value -> set balance

function setBalance(value){
    let balanceElement = document.getElementById("balance");
    balanceElement.innerText=value
}


//id > hide all > show all

function showOnly(id){
    let addMoney = document.getElementById("add-money");
    addMoney.classList.add("hidden");

    let cashOut = document.getElementById("cashout");
    cashOut.classList.add("hidden");

    let transferMoney = document.getElementById("transfer-money");
    transferMoney.classList.add("hidden")

    let history = document.getElementById("history");
    history.classList.add("hidden")

    let selected=document.getElementById(id)
    selected.classList.remove("hidden")
}



//history




