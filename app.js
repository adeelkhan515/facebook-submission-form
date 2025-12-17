




function myAlert(message) {
    Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Something went wrong!",
        footer: '<a href="#">${message}!</a>'
    });
}



var emailInput = document.getElementById("email")
var passInput = document.getElementById("password")

function submitform(e) {

    e.preventDefault()

    if (emailInput.value.trim() == "") {
        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Please Enter a Email!",
            footer: '<a href="#">Why do I have this issue?</a>'
        });
        return
    }

    if (passInput.value.trim() == "") {
        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Please Enter a Password!",
            footer: '<a href="#">Why do I have this issue?</a>'
        });
        return
    }

    if (passInput.value.length <= 7) {
        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Please Enter at Least 8 Characters. ",
            footer: '<a href="#">Why do I have this issue?</a>'
        });
        return
    }


    else {
        Swal.fire({
            title: "Congratulation!",
            icon: "success",
            draggable: true
        });
    }

}