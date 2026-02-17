let menuVisible = false;
//Función que oculta o muestra el menu
function mostrarOcultarMenu(){
    if(menuVisible){
        document.getElementById("nav").classList ="";
        menuVisible = false;
    }else{
        document.getElementById("nav").classList ="responsive";
        menuVisible = true;
    }
}

function seleccionar(){
    //oculto el menu una vez que selecciono una opcion
    document.getElementById("nav").classList = "";
    menuVisible = false;
}
//Funcion que aplica las animaciones de las habilidades
function efectoHabilidades(){
    var skills = document.getElementById("skills");
    var distancia_skills = window.innerHeight - skills.getBoundingClientRect().top;
    if(distancia_skills >= 300){
        let habilidades = document.getElementsByClassName("progreso");
        habilidades[0].classList.add("htmlcss");
        habilidades[1].classList.add("php");
        habilidades[2].classList.add("javascript");
        habilidades[3].classList.add("wordpress");
        habilidades[4].classList.add("photoshop");
        habilidades[5].classList.add("cybersecurity");
        habilidades[6].classList.add("databasesmsql");
        habilidades[7].classList.add("accountingfinance");
        habilidades[8].classList.add("databasesmsql");
        habilidades[9].classList.add("problem-solving");
        habilidades[10].classList.add("decision-making");
        habilidades[11].classList.add("creativity-innovation");
        habilidades[12].classList.add("analytical-skills");
        habilidades[13].classList.add("proyect");
        habilidades[14].classList.add("teamwork");
        habilidades[15].classList.add("strategic-planning");
    }
}


//detecto el scrolling para aplicar la animacion de la barra de habilidades
window.onscroll = function(){
    efectoHabilidades();
} 


const form = document.getElementById("contact-form");
const responseMsg = document.getElementById("response");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const data = {
        name: form.name.value,
        phone: form.phone.value,
        email: form.email.value,
        topic: form.topic.value,
        message: form.message.value
    };

    fetch("https://script.google.com/macros/s/AKfycbyIggbuFhrG33Bx-qXDRu4dxFixg5yGzs0VX3_5GSwbgAxvwRUYJ4O20M4SlyvSXZHLtg/exec", {
        method: "POST",
        body: JSON.stringify(data)
    })
    .then(res => res.json())
    .then(result => {
        responseMsg.innerText = "Message sent successfully!";
        form.reset();
    })
    .catch(err => {
        responseMsg.innerText = "Error sending message.";
    });
});
