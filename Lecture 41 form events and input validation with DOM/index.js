
const form = document.querySelector("#form")
const btn = document.querySelector("#btn")
const username = document.querySelector("#username")
const bio = document.querySelector("#bio")
const charCount = document.querySelector("#char-count")
const checkBox = document.querySelector("#checkbox")
const country = document.querySelector("#country")
const passwordHint = document.querySelector("#password-hint")
const password = document.querySelector("#password")
//const errorMessage = document.querySelector("#error-message")

const LIMIT = 200
//charCount.textContent = `${LIMIT} charater remaining`

function showError(input , errorMessage){
input.parentElement.querySelector(".error-message").textContent = errorMessage
}

function clearError(input){
input.parentElement.querySelector(".error-message").textContent = ""
}

function validUsername(username){
    console.log(username.parentElement.querySelector(".error-message"));
    
    if (username.value.trim().length === 0){
        showError(username , "please enter your name")
        return false 
    }
    if(username.value.trim().length<3){
         showError(username , "username must be at least 3 character")
        return false
    }

    clearError(username)
    return true
}

function validPassword(password){
    console.log(password.parentElement.querySelector(".error-message"));
    
    if (password.value.trim().length === 0){
        showError(password , "please enter your password")
        return false 
    }
    if(password.value.trim().length<8){
         showError(password , "password must be at least 8 character")
        return false
    }

    clearError(password)
    return true
}

form.addEventListener("submit", (e) => {
    e.preventDefault();

    // const password = document.querySelector("#password").value
    
    const isUsernameValid = validUsername(username); // passing username element
    const isPasswordValid = validPassword(password); // passing password element

    if(isUsernameValid && isPasswordValid){
      document.querySelector("h1").classList.remove("hidden")
    }
})

//bio.addEventListener("input", (e) => {
//    const remaining = LIMIT - bio.value.length
//    charCount.textContent = `${remaining} characters remaining `
//})


//username.addEventListener("change", (e) => {
//    console.log( " change event" , username.value);
//})

//username.addEventListener("input", (e) => {
//    console.log( "input event" , username.value);
//})

//checkBox.addEventListener("change" , (e) => {
//    console.log(checkBox.checked);
//})

//country.addEventListener("change" , (e) => {
//    console.log(country.value);
//})

//username.addEventListener("focus", (e) => {
//    console.log( "input event" , username.value)
//})

//username.addEventListener("blur", (e) => {
//    console.log( "blur event" , username.value)
//})

//password.addEventListener("focus", (e) => {
//    passwordHint.classList.remove("hidden")
//})

//password.addEventListener("blur", (e) => {
//    passwordHint.classList.add("hidden")
//})