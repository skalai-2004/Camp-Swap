document.getElementById("signuppage").addEventListener('submit', function(event){
    event.preventDefault()
let userName= document.getElementById("username").value.trim()
let email= document.getElementById("emailvalue").value.trim()
let password= document.getElementById("password").value.trim()
let copassword= document.getElementById("copassword").value.trim()


let uerror=document.getElementById("user-error")
let eerror=document.getElementById("email-error")
let perror=document.getElementById("pass-error")
let cerror=document.getElementById("cpass-error")

let isvalid =true

let upattern = /^[A-Za-z]+ [A-za-z0-9]+$/;
 let emailpattern =/^[a-z0-9]+@[a-z]{4,}\.[a-z]{2,4}$/;
//userName
if(userName === "")
{
uerror.innerText="*name is required"
 isvalid =false
}
else if (!upattern.test(userName))
{
    uerror.innerText="*enter full name"
    isvalid =false
}
else if (upattern.test(userName))
{
    uerror.innerText=""
    isvalid =true
}
//email
if(email === "")
{
eerror.innerText="*email is required"
isvalid =false
}
else if (!emailpattern.test(email))
{
    eerror.innerText="*enter a valid email id"
    isvalid =false
}
else if (emailpattern.test(email))
{
    eerror.innerText=""
     isvalid =true
}

//password
if(password === "")
{
perror.innerText="*password is required"
isvalid =false
}
else if (password.length<5 || password.length>10)
{
    perror.innerText="*password should be in 5 to 9 characters"
    isvalid =false
}
else if (password.length>3||password.length<10)
{
   perror.innerText=""
    isvalid =true
}

//confirm password
if(copassword==="")
    {
cerror.innerText="*confirm password is required"
isvalid =false
    }
else if (copassword !== password)
{
    cerror.innerText="*confirm password is not matched"
    isvalid =false
}
else if (copassword===password)
{
    cerror.innerText=""
    isvalid =true
}
if(isvalid){
    alert(`Hello ${userName} ,Welcome to our page 🌸`)
}
})


