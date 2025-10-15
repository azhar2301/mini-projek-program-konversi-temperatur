// aplikasi web konversi temperatur

const textBox = document.getElementById("textBox");
const toFahrenheit = document.getElementById("toFahrenheit");
const toCelsius = document.getElementById("toCelsius");
const hasil = document.getElementById("hasil");
let temp;

function convert(){
    if(toFahrenheit.checked){
        temp = Number(textBox.value);
        temp = temp * 9 / 5 + 32;
        hasil.textContent = temp.toFixed(1) + `ºF`;
    }
    else if(toCelsius.checked){
        temp = Number(textBox.value);
        temp = (temp - 32) * (5/9);
        hasil.textContent = temp.toFixed(1) + `ºC`;
    }
    else{
        hasil.textContent = `Tolong pilih unit`;
    }
}
