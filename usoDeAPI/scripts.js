const form = document.getElementById('form-endereco');
const campos = ['cep', 'logradouro', 'bairro', 'cidade', 'estado', 'numero'];

// Restaurar dados ao carregar a página
window.addEventListener('load', () => {
  campos.forEach(campo => {
    const valor = localStorage.getItem(campo);
    if (valor) {
      document.getElementById(campo).value = valor;
    }
  });
});

// Salvar dados no Web Storage
form.addEventListener('input', () => {
  campos.forEach(campo => {
    const valor = document.getElementById(campo).value;
    localStorage.setItem(campo, valor);
  });
});

// 📬 Buscar endereço via CEP
document.getElementById('cep').addEventListener('blur', (evento) => {
  const cep = evento.target.value.trim();

  if (cep.length !== 8 || isNaN(cep)) return;

  fetch(`https://viacep.com.br/ws/${cep}/json/`)
    .then(response => response.json())
    .then(data => {
      if (!data.erro) {
        document.getElementById('logradouro').value = data.logradouro || '';
        document.getElementById('bairro').value = data.bairro || '';
        document.getElementById('cidade').value = data.localidade || '';
        document.getElementById('estado').value = data.uf || '';
      } else {
        alert('CEP não encontrado.');
      }
    })
    .catch(error => {
      console.error('Erro ao buscar CEP:', error);
    });
});
