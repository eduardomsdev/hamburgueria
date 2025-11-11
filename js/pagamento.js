//  Seleção dos elementos 
const campos = document.querySelectorAll('#formPagamento input[required]');
const form = document.getElementById('formPagamento');
const mensagemSucesso = document.getElementById('mensagemSucesso');
const animacao = document.getElementById('animacao-pagamento');

//  Funções de erro 
function mostrarErro(campo, msg) {
  const small = document.getElementById(`erro-${campo.id}`);
  if (small) small.textContent = msg;
  campo.classList.add('invalido');
}

function limparErro(campo) {
  const small = document.getElementById(`erro-${campo.id}`);
  if (small) small.textContent = '';
  campo.classList.remove('invalido');
}

function validarCampo(campo) {
  const valor = campo.value.trim();
  const id = campo.id;

  if (!valor) return mostrarErro(campo, 'Preenchimento obrigatório');

  switch (id) {
    case 'email':
      const regexEmail = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
      if (!regexEmail.test(valor)) return mostrarErro(campo, 'Formato de e-mail inválido');
      break;

    case 'telefone':
      const tel = valor.replace(/\D/g, '');
      if (tel.length < 10) return mostrarErro(campo, 'Telefone inválido');
      break;

    case 'cep':
      const cep = valor.replace(/\D/g, '');
      if (cep.length !== 8) return mostrarErro(campo, 'CEP deve ter 8 números');
      break;

    case 'cartao':
      const limpo = valor.replace(/\D/g, '');
      if (limpo.length < 13 || limpo.length > 19) return mostrarErro(campo, 'Número de cartão inválido');
      break;

    case 'validade':
      const re = /^(0[1-9]|1[0-2])\/\d{2}$/;
      if (!re.test(valor)) return mostrarErro(campo, 'Formato MM/AA');
      break;

    case 'cvv':
      if (valor.length < 3 || valor.length > 4) return mostrarErro(campo, 'CVV inválido');
      break;
  }

  limparErro(campo);
  return true;
}

//  Validação 
campos.forEach(campo => {
  campo.addEventListener('blur', () => validarCampo(campo));
  campo.addEventListener('input', () => validarCampo(campo));
});

//  Envio do formulário 
form.addEventListener('submit', e => {
  e.preventDefault();

  let valido = true;
  campos.forEach(campo => {
    if (!validarCampo(campo)) valido = false;
  });

  const metodo = document.querySelector('input[name="pagamento"]:checked');
  if (!metodo) {
    alert('Selecione uma forma de pagamento');
    valido = false;
  }

  if (!valido) return;

  //  animação de processamento
  animacao.classList.remove('hidden');
  mensagemSucesso.textContent = '';
  form.querySelector('.btn-pagar').disabled = true;

  setTimeout(() => {
    animacao.classList.add('hidden');
    mensagemSucesso.innerHTML = '✅ Pagamento aprovado! Seu pedido está a caminho 🍔';
    form.reset();
    form.querySelector('.btn-pagar').disabled = false;

    //  Confete 
    for (let i = 0; i < 40; i++) {
      const confete = document.createElement('div');
      confete.className = 'confete';
      confete.style.left = Math.random() * 100 + 'vw';
      confete.style.background = `hsl(${Math.random() * 360}, 80%, 60%)`;
      confete.style.animationDelay = Math.random() * 2 + 's';
      document.body.appendChild(confete);
      setTimeout(() => confete.remove(), 3000);
    }

    //  Som de sucesso 
    const som = new Audio('https://assets.mixkit.co/active_storage/sfx/2018/2018-preview.mp3');
    som.play();
  }, 2000);
});

//  CSS do confete 
const estiloConfete = document.createElement('style');
estiloConfete.innerHTML = `
.confete {
  position: fixed;
  top: 0;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  animation: cair 3s linear forwards;
  z-index: 9999;
}
@keyframes cair {
  to { transform: translateY(100vh) rotate(720deg); opacity: 0; }
}
`;
document.head.appendChild(estiloConfete);
