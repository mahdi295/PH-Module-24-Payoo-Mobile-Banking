document.getElementById("btn-login").addEventListener('click',function(){
    //get the mobile number

    let inputNumber = document.getElementById("input-number");
    let contractNumber=inputNumber.value
    console.log(contractNumber)
    //get the pin

    let inputPin = document.getElementById("input-pin");
    let pin=inputPin.value
    console.log(pin)
    // match pin and mbl number

    if(contractNumber=='01628204472' && pin=='12345678'){
      //true=alert>homepage
      alert("Login Successfull");
      window.location.assign("./Home.html");
    }
    
    //false=alert>return
    else{
        alert("Login Failed")
        return
    }
});