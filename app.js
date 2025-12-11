// // login function sab sy pehly yahan velue get krni hy 
// function logInform() {
//     event.preventDefault()
//     var logemail = document.getElementById("lemail").value
//     var logpass = document.getElementById("lpassword").value
//     var getData = JSON.parse(localStorage.getItem("signindata"))
//     if (getData.semail !== logemail) {
//         alert("Invalid Email")
//     } else if (getData.scpassword !== logpass) {
//         alert("Invalid Password")
//     } else {
//         alert("Login Successful")
//         window.location.href = "/dashboard.html"
//     }
//     console.log(logemail, logpass);

// }
// // function login(){
// //     event.preventDefault()
// //     var loginEmail = document.getElementById("loginEmail").value
// //     var loginPass = document.getElementById("loginPass").value
// //     var getData = JSON.parse(localStorage.getItem(""))
// //     // console.log(loginEmail,getData.email, loginPass,getData.password);
// //     if(getData.email !== loginEmail){
// //         alert("Invalid Email")
// //     }else if(getData.password !== loginPass){
// //         alert("Invalid Password")
// //     }else{
// //         alert("Login Successful")
// //         window.location.href="/dashboard.html"
// //     }

// // }
// // function logout(){
// //     window.location.href = "/"
// // }

// // signin function jis sy velue get hogi 

// function signInform() {
//     event.preventDefault()
//     var sname = document.getElementById("name").value
//     var semail = document.getElementById("email").value
//     var spassword = document.getElementById("password").value
//     var scpassword = document.getElementById("cpassword").value
//     // console.log(sname,semail, spassword, scpassword);

//     var signindata = {
//         sname,
//         semail,
//         spassword,
//         scpassword
//     }
//     if (scpassword !== spassword) {
//         alert("Passwords should be identical")
//     } else {
//         localStorage.setItem("data", JSON.stringify(signindata))
//         alert(name + " Registered Successfully")
//         window.location.href = "/dashboard.html"
//     }
// }



//sign in function
function signInform() {
    event.preventDefault()
    var sname = document.getElementById("name").value
    var semail = document.getElementById("email").value
    var spassword = document.getElementById("password").value
    var scpassword = document.getElementById("cpassword").value

    if (spassword !== scpassword) {
        alert("Passwords should be identical")
        return
    }

    var signindata = {
        sname,
        semail,
        spassword
    }

    localStorage.setItem("signindata", JSON.stringify(signindata))
    alert(sname + " Registered Successfully")
    window.location.href = "/dashboard.html"
}
document.getElementById("name").value = " "
document.getElementById("email").value= " "
document.getElementById("password").value = " "
document.getElementById("cpassword").value = " "

//log in function
function logInform() {
    event.preventDefault()

    var logemail = document.getElementById("lemail").value
    var logpass = document.getElementById("lpassword").value

    var getData = JSON.parse(localStorage.getItem("signindata"))

    if (!getData) {
        alert("No user found! Please sign up first.")
        return
    }

    if (getData.semail !== logemail) {
        alert("Invalid Email")
    }
    else if (getData.spassword !== logpass) {
        alert("Invalid Password")
    }
    else {
        Swal.fire({
            title: "Congratulations!",
            text: "You logIn successfully",
            icon: "success"
        });
        window.location.href = "/dashboard.html"
    }
}
document.getElementById("lemail").value= ""
document.getElementById("lpassword").value = ""
