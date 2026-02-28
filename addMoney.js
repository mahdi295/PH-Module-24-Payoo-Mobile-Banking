document.getElementById("add-money-btn").addEventListener("click",function(){
    let selectBank = getValueFromInput("add-select-bank");
    if(selectBank==="Select A Bank"){
        alert("Please select a bank")
        return;
    }

    let bankAccountNumber = getValueFromInput("add-bank-account-number");
    if(bankAccountNumber.length!=11){
        alert("Invalid Number")
        return
    }

    let addAmount=getValueFromInput("add-amount")
    let currentBalance=getBalance()
    let newBalance=currentBalance + Number(addAmount)

    let addPinNumber = getValueFromInput("add-money-pin");
    if(addPinNumber==="12345678"){
        alert(`Add Money Success From ${selectBank} at ${new Date}`)
        setBalance(newBalance)


        let history = document.getElementById("history-container");

        let newHistory = document.createElement("div");

        newHistory.innerHTML = `
<div class="p-5 transaction-card bg-base-100">
          Add Money Success From ${selectBank}, acc no ${bankAccountNumber} at ${new Date()}
        </div>
`;

history.append(newHistory)


    }else{
        alert("Invalid Pin")
        return
    }

});