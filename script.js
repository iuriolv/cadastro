document.getElementById('cep').addEventListener('blur', (evento) => {
    const elememto = evento.target;
    const cepInformado = elememto.value;

    if (!(cepInformado.length === 8))
        return;

    fetch(`https://viacep.com.br/ws/${cepInformado}/json/`)
        .then(response => response.json())
        .then(data => {
            if (!data.erro) {
                document.getElementById('logradouro').value = data.logradouro;
                document.getElementById('bairro').value = data.bairro;
                document.getElementById('cidade').value = data.localidade;
                document.getElementById('estado').value = data.uf;
            } else {
                alert('CEP não encontrado!');
            }
        })
        .catch(erro => console.error('Erro ao buscar o CEP:', erro));
});

const campos = ['nome', 'email', 'cep', 'logradouro', 'bairro', 'cidade', 'estado', 'numero'];

function salvarFormulario() {
    campos.forEach(id => {
        localStorage.setItem(id, document.getElementById(id).value);
    });
}

function carregarFormulario() {
    campos.forEach(id => {
        const valor = localStorage.getItem(id);

        if (valor) {
            document.getElementById(id).value = valor;
        }
    });
}

window.addEventListener('DOMContentLoaded', carregarFormulario);

campos.forEach(id => {
    document.getElementById(id).addEventListener('input', salvarFormulario);
});