const loginItem = document.getElementById("loginItem")
const emailInput = document.getElementById("emailInput")
const passwordInput = document.getElementById("passwordInput")
const loginBtn = document.getElementById("loginBtn")

// let email = ""
// let password = ""

let userData = {}

emailInput.addEventListener("input", (e) => {
    // email = e.target.value    
    userData = {
        ...userData,
        email: e.target.value
    }
})

passwordInput.addEventListener("input", (e) => {
    // password = e.target.value    
    userData = {
        ...userData,
        password: e.target.value
    }
})

const loginUser = async () => {
    try {
        const res = await fetch("https://ilkinibadov.com/api/v1/auth/login", {
            method: "POST",
            body: JSON.stringify(userData),
            headers: {
                "Content-Type": "application/json"
            }
        })
        if(res.ok){
            const data = await res.json()
            console.log(data)
            window.location.href = "http://127.0.0.1:5500/data.html";
        } else {
            alert("Email or Password is incorrect")
        }
    } catch (error) {
        console.error(error)
    }
}

loginBtn.addEventListener("click", loginUser)

