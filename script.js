const password = document.getElementById("password");
const strengthBar = document.getElementById("strengthBar");
const strengthText = document.getElementById("strengthText");

const showBtn = document.getElementById("showBtn");
const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");
const resetBtn = document.getElementById("resetBtn");
password.addEventListener("input", checkPassword);

// Show / Hide Password
showBtn.addEventListener("click", () => {
    if (password.type === "password") {
        password.type = "text";
        showBtn.innerHTML = '<i class="fa-solid fa-eye-slash"></i>';
    } else {
        password.type = "password";
        showBtn.innerHTML = '<i class="fa-solid fa-eye"></i>';
    }
});

// Check Password Strength
function checkPassword() {

    let pass = password.value;

    let length = pass.length >= 8;
    let upper = /[A-Z]/.test(pass);
    let lower = /[a-z]/.test(pass);
    let number = /[0-9]/.test(pass);
    let special = /[^A-Za-z0-9]/.test(pass);

    updateRule("rule1", length);
    updateRule("rule2", upper);
    updateRule("rule3", lower);
    updateRule("rule4", number);
    updateRule("rule5", special);

    let score = 0;

    if(length) score++;
    if(upper) score++;
    if(lower) score++;
    if(number) score++;
    if(special) score++;

    if(score <= 2){
        strengthBar.style.width = "35%";
        strengthBar.style.background = "red";
        strengthText.innerHTML = "🔴 Weak Password";
    }
    else if(score <= 4){
        strengthBar.style.width = "70%";
        strengthBar.style.background = "orange";
        strengthText.innerHTML = "🟡 Medium Password";
    }
    else{
        strengthBar.style.width = "100%";
        strengthBar.style.background = "limegreen";
        strengthText.innerHTML = "🟢 Strong Password";
    }

}

// Update Checklist
function updateRule(id, status){

    let rule = document.getElementById(id);

    if(status){
        rule.innerHTML = "✅ " + rule.innerHTML.substring(2);
    }else{
        rule.innerHTML = "❌ " + rule.innerHTML.substring(2);
    }

}

// Generate Strong Password
generateBtn.addEventListener("click", () => {

    const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()";

    let newPassword = "";

    for(let i=0;i<14;i++){

        newPassword += chars.charAt(
            Math.floor(Math.random()*chars.length)
        );

    }

    password.value = newPassword;

    checkPassword();

});
resetBtn.addEventListener("click", () => {

    password.value = "";

    strengthBar.style.width = "0%";

    strengthText.innerHTML = "Password Strength";

    document.getElementById("rule1").innerHTML = "❌ Minimum 8 Characters";
    document.getElementById("rule2").innerHTML = "❌ One Uppercase Letter";
    document.getElementById("rule3").innerHTML = "❌ One Lowercase Letter";
    document.getElementById("rule4").innerHTML = "❌ One Number";
    document.getElementById("rule5").innerHTML = "❌ One Special Character";

});