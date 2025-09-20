function confirmaRegistre() {
    alert("Registrant estudiant");
    console.log("registrant estudiant");
    var form = document.getElementById("formulari");
    form.innerHTML = '<p id="registrat" class="important">Registre completat!</p>';
    return false;


}