const btn = document.getElementById("chatbotBtn");
const win = document.getElementById("chatbotWindow");

btn.addEventListener("click", () => {

if(win.style.display === "block"){
win.style.display = "none";
}else{
win.style.display = "block";
}

});

function addMessage(text,type){

const messages =
document.getElementById("chatMessages");

const div =
document.createElement("div");

div.className =
type === "user"
? "user-message"
: "bot-message";

div.innerText = text;

messages.appendChild(div);

messages.scrollTop =
messages.scrollHeight;

}

function sendMessage(){

const input =
document.getElementById("userInput");

const text =
input.value.trim().toLowerCase();

if(!text) return;

addMessage(input.value,"user");

let response =
`❓ No encontré una respuesta para esa consulta.

Prueba preguntando:

• Accidente laboral
• Incidente de trabajo
• COPASST
• Acoso laboral
• Prestaciones ATEL
• Teletrabajo
• Fatiga visual
• Túnel carpiano
• Pausas activas`;

for(let intent of intents){

for(let keyword of intent.keywords){

if(text.includes(keyword)){

response =
intent.response;

break;

}

}

}

addMessage(response,"bot");

input.value="";
}
