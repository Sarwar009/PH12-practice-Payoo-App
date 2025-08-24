const validPin = 1234
const transactionData = []


// get id 
const getId = id => document.getElementById(id);

// functions to get input values
function getInputValueNumber (id){
    return inputFieldValueNumber = parseInt(getId(id).value);
}

function getInputValue (id){
    return inputFieldValue = getId(id).value;
}

// function to get innertext
function getInnerText(id){
    return elementValueNumber = parseInt(getId(id).innerText)
}

// function to set innerText
function setInnerText(value){
    getId("available-balance").innerText = value
}

//function to toggle
function handleToggle(id) {
    const forms = document.getElementsByClassName("form")
    for(const form of forms){
        form.style.display = "none"
    }
    document.getElementById(id).style.display = "block"
}

//function to toggle buttons
function handleButtonToggle(id){
    const formBtns = document.getElementsByClassName("form-btn")

    
    for(const btn of formBtns){
        btn.classList.remove("border-[#0874f2]","bg-[#0874f20d]")
        btn.classList.add("border-gray-300")


    }

getId(id).classList.remove("border-gray-300")
    getId(id).classList.add("border-[#0874f2]","bg-[#0874f20d]")
}



// add money feature

getId("add-money-btn").addEventListener("click",function(e){
    e.preventDefault()
    const bank = getInputValue("bank");
    const accountNumber = getId("account-number").value

    const amount = getInputValueNumber("add-amount")
    
    if(amount<=0){
        alert("invalid amount")
        return;
    }

    const pinNumber = getInputValueNumber("add-pin")


    const availableBalance = getInnerText("available-balance")


    if(accountNumber.length<11){
        alert("Invalid account Number");
        return;
    }

    if(pinNumber !== validPin){
        alert("Invalid pin Number")
        return;
    }

    const totalNewAvailableBalance = amount+availableBalance

 
    setInnerText(totalNewAvailableBalance)

    const data = {
        name:"Add Money",
        date:new Date().toLocaleTimeString()
    }

    transactionData.push(data)
    console.log(transactionData)


})


//cashout money feature

getId("withdraw-btn").addEventListener("click",function(e){
    e.preventDefault()
    
    const amount = getInputValueNumber("withdraw-amount")

    const availableBalance =getInnerText("available-balance")

    if(amount<=0 || amount>availableBalance){
        alert("invalid amount")
        return
    }

    const totalNewAvailableBalance = availableBalance - amount

    console.log(totalNewAvailableBalance)

    setInnerText(totalNewAvailableBalance)
    
    const data = {
        name:"Cash Out",
        date:new Date().toLocaleTimeString()
    }

    transactionData.push(data)
    console.log(transactionData)
})


getId("transactions-button").addEventListener("click",function(){
    const transactionContainer = getId("transaction-container")
    transactionContainer.innerText = ""

    for(const data of transactionData){
        const div = document.createElement("div")
        div.innerHTML=`
        <div class=" bg-white rounded-xl p-3 flex justify-between items-center mt-3">
              <div class="flex items-center">
                  <div class="p-3 rounded-full bg-[#f4f5f7]">
                    <img src="./assets/wallet1.png" class="mx-auto" alt="" />
                  </div>
                  <div class="ml-3">
                    <h1>${data.name}</h1>
                    <p>${data.date}</p>
                  </div>
              </div>
      
              <i class="fa-solid fa-ellipsis-vertical"></i>
            </div>
        `

        transactionContainer.appendChild(div)


    }
})


// toggling feature

getId("add-button").addEventListener("click",function(e){
    handleToggle("add-money-parent")

    handleButtonToggle("add-button")

})
getId("cash-out-button").addEventListener("click",function(){
    handleToggle("cash-out-parent")
    handleButtonToggle("cash-out-button")
 
})

getId("transfer-button").addEventListener("click",function(){

    handleToggle("transfer-money-parent")
    handleButtonToggle("transfer-button")
})
getId("bonus-button").addEventListener("click",function(){
    handleToggle("get-bonus-parent")
    handleButtonToggle("bonus-button")
})
getId("bill-button").addEventListener("click",function(){
    handleToggle("pay-bill-parent")
    handleButtonToggle("bill-button")
})
getId("transactions-button").addEventListener("click",function(){
    handleToggle("transactions-parent")
    handleButtonToggle("transactions-button")
})

// log out button 

document.getElementById ('log-out').addEventListener ("click", function (e) {
  e.preventDefault ();
      window.location.href = './login.html';
});