document
  .getElementById("transfer-btn")
  .addEventListener("click", function () {
    let userAccountNumber = document.getElementById("user-account-number");
    let userNumberValue=userAccountNumber.value
    if(userNumberValue.length!=11){
        alert("Invelid User Number")
        return
    }
    console.log(userNumberValue)


    let transferAmount = document.getElementById("transfer-amount");
    let transferAmountValue=transferAmount.value
    console.log(transferAmountValue)


    let balanceElement = document.getElementById("balance");
    let balance=balanceElement.innerText
    console.log(balance)

    let newBalance=Number(balance)-Number(transferAmountValue)
    console.log(newBalance)


    let transferpinNumber = document.getElementById("transfer-pin-number");
    let pinNumberValue=transferpinNumber.value
    if(pinNumberValue==="12345678"){
        alert("Transfer Money Successfully")
        balanceElement.innerText=newBalance;

        let history = document.getElementById("history-container");
        let newHistory=document.createElement("div")

        newHistory.innerHTML = `
        <div class="p-5 transaction-card bg-base-100">
          Transfer Money Successfully ${transferAmountValue} to ${userNumberValue} at ${new Date()}
        </div>
        `;

        history.append(newHistory)
    }
    else{
        alert("Invalid Pin")
        return
    }
  });