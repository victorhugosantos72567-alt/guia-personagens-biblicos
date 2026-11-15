const capitulos = [
    { texto: "Gênesis 1  - A criação", link: "https://www.bibliaonline.com.br/acf/gn/1" },
    { texto: "Êxodo 20 - Os Dez Mandamentos", link: "https://www.bibliaonline.com.br/acf/ex/20" },
    { texto: "Salmos 23 - O Senhor é meu pastor", link: "https://www.bibliaonline.com.br/acf/sl/23" },
    { texto: "Mateus 5 - O Sermão da Montanha", link: "https://www.bibliaonline.com.br/acf/mt/5" },
    { texto: "Deuteronômio 6 - O amor a Deus", link: "https://www.bibliaonline.com.br/acf/dt/6" },
    { texto: "Josué 1 - A coragem de Josué", link: "https://www.bibliaonline.com.br/acf/js/1" },
    { texto: "Isaías 53 - O Servo Sofredor", link: "https://www.bibliaonline.com.br/acf/is/53" },
];
const hoje = new Date();
const capituloDoDia = Math.floor(hoje.getTime() / (1000 * 60 * 60 * 24));
const indice = capituloDoDia % capitulos.length;

const capituloSelecionado = capitulos[indice];

document.getElementById("capitulo-do-dia").textContent = capituloSelecionado.texto;
document.getElementById("capitulo-do-dia").href = capituloSelecionado.link;

const dataOntem = new Date();
dataOntem.setDate(dataOntem.getDate() - 1);
const ontem = dataOntem.toLocaleDateString();

let streakAtual = localStorage.getItem("streakDias");
let ultimaData = localStorage.getItem("ultimaData");

if (ultimaData == hoje) {
    streakAtual = Number(streakAtual);
} else if (ultimaData == ontem) {
    streakAtual = Number(streakAtual) + 1;
} else {
    streakAtual = 1;
}

localStorage.setItem("streakDias", streakAtual);
localStorage.setItem("ultimaData", hoje);

let MensagemStreak;
if (streakAtual == 1) {
    MensagemStreak = `🔥${streakAtual} dia de leitura`;
} else {
    MensagemStreak = `🔥${streakAtual} dias seguidos de leitura!`;
}
document.getElementById("streak").textContent = MensagemStreak;