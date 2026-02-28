document.getElementById("cashout-btn").addEventListener("click", function () {
  //get the agent number and validate
  let cashoutNumber = getValueFromInput("agent-number");
  console.log(cashoutNumber);
  if (cashoutNumber.length != 11) {
    alert("Invalid Number");
    return;
  }

  //get the amount,validate,convert to number
  let cashAmount = getValueFromInput("amount");
  console.log(cashAmount);

  //get the current balance,validate,convert to number
  let currentBalance=getBalance();

  //calculate the new balance
  let newBalance = currentBalance - Number(cashAmount);
  console.log(newBalance);
  if (newBalance < 0) {
    alert("Invalid Amount");
    return;
  }

  //get the pin and verify
  let cashoutPin = getValueFromInput("pin-number");
  //true::show an alert>set balance
  //false::show an error>return
  if (cashoutPin === "12345678") {
    alert("Cashout Successfull");
    setBalance(newBalance)
    console.log(newBalance);

    let history = document.getElementById("history-container");

    let newHistory = document.createElement("div");

    newHistory.innerHTML = `
<div class="p-5 transaction-card bg-base-100">
          CashOut Success ${cashAmount}, agent no. ${cashoutNumber} at ${new Date()}
        </div>
`;

    history.append(newHistory);


  } else {
    alert("Invalid Pin");
    return;
  }
});

/* document.getElementById('cashout-btn').addEventListener('click', function(){
    //get the agent number and validate
    let agentNumberInput = document.getElementById("agent-number");
    let agentNumber=agentNumberInput.value
    if(agentNumber.length!=11){
        alert("Invalid Number")
        return
    }
    console.log(agentNumber)
    //get the amount,validate,convert to number
    let amountInput = document.getElementById("amount");
    let cashAmount=amountInput.value
    console.log(cashAmount)
    //get the current balance,validate,convert to number
    let balanceElement = document.getElementById("balance");
    let balance=balanceElement.innerText
    console.log(balance)
    //calculate the new balance

    let newBalance = Number(balance) - Number(cashAmount);

    if(newBalance<0){
        alert("Invalid Amount")
        return
    }
    //get the pin and verify
    let cashoutPinInput = document.getElementById("pin-number");
    let cashoutPin=cashoutPinInput.value
    if(cashoutPin==="12345678"){
        alert("Cashout Successfull")
        balanceElement.innerText = newBalance;
        console.log(newBalance)
    }
    else{
        alert("Invalid Pin")
        return
    }
    //true::show an alert>set balance
    //false::show an error>return
}) */
