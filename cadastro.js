const form = document.getElementById = ('form-cadastro');

form.AddEventListener = ('submit', function (event) {
    event.preventDefault();

    limparErros();

    let formValid = true;

    const email = getElementById('email').value.trim;
    const name = getElementById('nome').value.trim;
    const lastName = getElementById('lastName').value.trim;
    const passcode = getElementById('passcode').value;
    const passConfirm = getElementById('passConfirm').value;

    const regexEmail = /^[a-zA-z0-9._%+-]+@[a-zA-z0-9+(\.[a-zA-Z])*\.[a-zA-Z]{2,}$]/;
    if (email === '') {
        showError ('error-email', 'E-mail é obrigatório');
        formValid = false;
    } else if (!regexEmail.test(email)) {
        showError ('error-email', 'Digite um e-mail válido');
        formValid = false;
    }

    const regexName = /^\p{L}+$/u;
    if (name === ''){
        showError ('error-name', 'Nome é obrigatório');
        formValid = false;
    } else if (name < 3){
        showError ('error-name', 'Deve conter no mínimo 3 caracteres');
        formValid = false;
    } else if (!regexName.test(name)){
        showError ('error-name', 'Deve conter apenas letras');
        formValid = false;
    }
    
    const regexLastName = /^\p{L}+(?=[ '\p{L}]+)*$/u
    if (lastName === ''){
        showError ('error-name', 'Sobrenome é obrigatório');
        formValid = false;
    } else if (name < 3){
        showError ('error-name', 'Deve conter no mínimo 3 caracteres');
        formValid = false;
    } else if (!regexName.test(name)){
        showError ('error-name', 'Deve conter apenas letras');
        formValid = false;
    }

    if (passcode === ''){
        showError ('error-password', 'A senha é obrigatória');
        formValid = false;
    } else if (passcode.lenght > 8){
        showError ('error-password', 'A senha deve conter 8 caracteres');
        formValid = false;
    }

    if (passConfirm !== passcode){
        showError ('error-passConfirm', 'As senhas não coincidem');
        formValid = false;
    }

    if (formValid){
        console.log('Dados pronto para envio:', {name, lastName, email, password});
        alert('Cadastro realizado com sucesso!');
        form.reset();
    }
});

function showError(idElement, message){
    const spanError = document.getElementById(idElement);
    spanError.textContent = message;
    spanError.style.color = 'red'
}

function limparErros(){
    const errors = document.querySelectorAll('.error');
    errors.forEach(error => error.textContent = '');
}
