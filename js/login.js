const form =
document.getElementById("loginForm");

form.addEventListener("submit",
function(event){

    event.preventDefault();

    const email =
    document.getElementById("email").value;

    const senha =
    document.getElementById("senha").value;

    if(
        email === "5734@gmail.com"
        &&
        senha === "5734"
    ){

        window.location.href =
        "painel.html";

    } else {

        alert("Email ou senha incorretos");

    }

});