const capitulos = [
    "Gênesis 1  - A criação",
    "Êxodo 19 - O chamado de Moisés",
    "Salmos 23 - O Senhor é meu pastor",
    "Mateus 5 - O Sermão da Montanha",
    "Deuteronômio 6 - O amor a Deus",
    "Josué 1 - A coragem de Josué",
    "Isaías 53 - O Servo Sofredor",
];
const hoje = new Date();
const capituloDoDia = Math.floor(hoje.getTime() / (1000 * 60 * 60 * 24)) % capitulos.length;
const indice = capituloDoDia % capitulos.length;

document.getElementById("capitulo-do-dia").textContent = capitulos[indice];