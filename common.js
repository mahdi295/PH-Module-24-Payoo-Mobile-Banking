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


