// characters array to choose password from
const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];

// accessing element from dom
const generateBtn = document.querySelector("#generate");
const slot1 = document.querySelector("#slot1");
const slot2 = document.querySelector("#slot2");

// eventlistener for generate passwords button
generateBtn.addEventListener("click", () => {
    slot1.textContent = "";
    slot2.textContent = "";
    generatedPassword();
});

// generate passoword from the characters array
function generatedPassword(){
    for(let i = 1; i <= 15; i++){
        let randomCharacter1 = Math.floor(Math.random() * characters.length),
        randomCharacter2 = Math.floor(Math.random() * characters.length);
        slot1.textContent += characters[randomCharacter1];
        slot2.textContent += characters[randomCharacter2];
    }
}