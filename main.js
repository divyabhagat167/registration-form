const togglepassworddvisibility =(inputElement,ToggleEvent)=> {
    if(inputElement.type === "password") {
        inputElement.type = "text";
        ToggleElement.innerHTML = '<i class="far fa-eye"></i>';

    }
    else
    {
     inputElement.type = "password";
     ToggleElement.innerHTML = '<i class="far fa-eye-slash"></i>';

    }
}
 const passwordInput = document.getElementById("password");
 const togglepassword =document.getElementById("togglepassword");
 const passwordconfire =document.getElementById("passwordconfire");
 const togglepasswordconfire =document.getElementById("togglepasswordconfire");

 togglepassword.addEventListener("click",() =>
{
    togglepasswordvisibility(passwordconfime,togglepasswordconfirm);
});