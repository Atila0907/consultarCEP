
const campoCep = document.getElementById("cep");
const botaoBuscar = document.getElementById("buscar");
const mensagem = document.getElementById("mensagem");
const resultado = document.getElementById("resultado");

botaoBuscar.addEventListener("click", consultarCep);

campoCep.addEventListener("keydown", (evento) => {
    if (evento.key === "Enter") {
        consultarCep();
    }
});

async function consultarCep() {

    // Captura o CEP digitado
    let cep = campoCep.value;

    // Remove pontos, hífens e outros caracteres
    cep = cep.replace(/\D/g, "");

    // Esconde o resultado anterior
    resultado.style.display = "none";

    // Verifica se o campo está vazio
    if (cep === "") {
        mensagem.textContent = "Digite um CEP.";
        return;
    }

    // Verifica se possui exatamente 8 números
    if (cep.length !== 8) {
        mensagem.textContent = "O CEP deve possuir 8 números.";
        return;
    }

    // Exibe mensagem de carregamento
    mensagem.style.color = "#0678cf";
    mensagem.textContent = "Buscando endereço...";

    try {

        // Monta o endereço da API
        const enderecoAPI = `https://viacep.com.br/ws/${cep}/json/`;

        // Consulta a API
        const resposta = await fetch(enderecoAPI);

        // Converte a resposta para objeto JavaScript
        const dados = await resposta.json();

        // Verifica se o CEP não foi encontrado
        if (dados.erro) {
            mensagem.style.color = "#d9534f";
            mensagem.textContent = "CEP não encontrado.";
            return;
        }

        // Exibe os dados do endereço
        document.getElementById("resultadoCep").textContent = dados.cep || "Não informado";
        document.getElementById("logradouro").textContent = dados.logradouro || "Não informado";
        document.getElementById("bairro").textContent = dados.bairro || "Não informado";
        document.getElementById("cidade").textContent = dados.localidade || "Não informado";
        document.getElementById("estado").textContent = dados.uf || "Não informado";

        // Mostra o resultado na tela
        resultado.style.display = "block";

        mensagem.textContent = "";

    } catch (erro) {

        // Trata falhas na comunicação com a API
        mensagem.style.color = "#d9534f";
        mensagem.textContent = "Erro ao consultar o CEP. Verifique sua conexão.";

    }
    
}
