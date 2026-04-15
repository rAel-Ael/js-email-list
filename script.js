const emailList = document.querySelector('#emailList');
const generationMail = document.querySelector('#generationMail');
const apiURL = 'https://flynn.boolean.careers/exercises/api/random/mail';


function generaLista() {

    emailList.innerHTML = '';

for (let i = 0; i < 10; i++) {
    

    fetch(apiURL)
        
        .then((risposta) => {
            return risposta.json();
        })
        .then(function (jsonData) {
            console.log(jsonData);

            const email = jsonData.response;
            console.log(email)
            const elenco = document.createElement("li");
            elenco.textContent = email;

            emailList.appendChild(elenco);


        })

        
    
}

    
    
}

generationMail.addEventListener('click', function () {
    generaLista();


})  


