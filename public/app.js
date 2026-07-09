// CORRIGIDO: 'document' com apenas um 'n' e o nome da variável alterado para 'form'
const form = document.getElementById('from'); 
const inputCidade = document.getElementById('cidade');
const resultado = document.getElementById('resultado');

const DESCRICOES = {
    "0": "Céu limpo",
    "1": "Poucas nuvens",
    "2": "Parcialmente nublado",
    "3": "Nublado",
    "45": "Neblina",
    "48": "Neblina com geada",
    "51": "Garoa leve",
    "61": "Chuva fraca",
    "63": "Chuva moderada",
    "65": "Chuva forte",
    "71": "Neve fraca",
    "80": "Pancadas de chuva",
    "95": "Tempestade",
};

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const cidade = inputCidade.value.trim();
    if (!cidade) return;

    resultado.innerHTML = "<p>Carregando...</p>";

    try {
        // CORRIGIDO: Adicionado o "=" após "?cidade" para enviar o parâmetro certo para a API
        const resp = await fetch("/api/clima?cidade=" + encodeURIComponent(cidade));
        const dados = await resp.json();

        if (dados.erro) {
            resultado.innerHTML = `<p class="erro">${dados.erro}</p>`;
            return;
        }
        
        const descricao = DESCRICOES[dados.codigo] || "Condição desconhecida"; 
    
        resultado.innerHTML = `
           <div class="local">${dados.cidade}, ${dados.pais}</div>
           <div class="temp">${dados.temperatura}°C</div>
           <div class="detalhe">${descricao}</div>
           <div class="detalhe">Vento: ${dados.vento} km/h</div>
        `;  
    } catch (err) {
        resultado.innerHTML = `<p class="erro">Não foi possível conectar ao servidor.</p>`;
    }
});