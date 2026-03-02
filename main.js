// =============================================
// JavaScript puro para validação do formulário
// Sem React, sem frameworks - só JS básico!
// =============================================

// ----- MÁSCARA DO TELEFONE -----
// Formata automaticamente enquanto digita: (XX) XXXXX-XXXX
document.getElementById('telefone').addEventListener('input', function(e) {
  // 1. Pega só os números (remove letras, espaços, etc)
  let valor = e.target.value.replace(/\D/g, '');

  // 2. Limita a 11 dígitos
  valor = valor.substring(0, 11);

  // 3. Aplica a máscara conforme vai digitando
  if (valor.length <= 2) {
    // Só o DDD: (XX
    valor = valor.length ? '(' + valor : '';
  } else if (valor.length <= 7) {
    // DDD + início: (XX) XXXXX
    valor = '(' + valor.substring(0, 2) + ') ' + valor.substring(2);
  } else {
    // Completo: (XX) XXXXX-XXXX
    valor = '(' + valor.substring(0, 2) + ') ' + valor.substring(2, 7) + '-' + valor.substring(7);
  }

  // 4. Coloca o valor formatado de volta no campo
  e.target.value = valor;
});

// ----- VALIDAÇÃO DO FORMULÁRIO -----
document.getElementById('formCadastro').addEventListener('submit', function(e) {
  // Impede o envio padrão do formulário (que recarregaria a página)
  e.preventDefault();

  // Pega os valores dos campos
  var nome = document.getElementById('nome').value.trim();
  var email = document.getElementById('email').value.trim();
  var telefone = document.getElementById('telefone').value.trim();

  // Array para guardar os erros encontrados
  var erros = [];

  // Limpa os erros visuais anteriores
  document.getElementById('nome').classList.remove('is-invalid');
  document.getElementById('email').classList.remove('is-invalid');
  document.getElementById('telefone').classList.remove('is-invalid');

  // --- Valida o NOME ---
  if (!nome) {
    erros.push('O nome completo é obrigatório.');
    document.getElementById('nome').classList.add('is-invalid');
    document.getElementById('erroNome').textContent = 'O nome completo é obrigatório.';
  } else if (nome.split(/\s+/).length < 2) {
    erros.push('Informe o nome completo (nome e sobrenome).');
    document.getElementById('nome').classList.add('is-invalid');
    document.getElementById('erroNome').textContent = 'Informe nome e sobrenome.';
  }

  // --- Valida o EMAIL ---
  if (!email) {
    erros.push('O e-mail é obrigatório.');
    document.getElementById('email').classList.add('is-invalid');
    document.getElementById('erroEmail').textContent = 'O e-mail é obrigatório.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    erros.push('Informe um e-mail válido.');
    document.getElementById('email').classList.add('is-invalid');
    document.getElementById('erroEmail').textContent = 'Informe um e-mail válido.';
  }

  // --- Valida o TELEFONE ---
  var digitosTelefone = telefone.replace(/\D/g, '');
  if (!telefone) {
    erros.push('O telefone é obrigatório.');
    document.getElementById('telefone').classList.add('is-invalid');
    document.getElementById('erroTelefone').textContent = 'O telefone é obrigatório.';
  } else if (digitosTelefone.length < 11) {
    erros.push('Telefone incompleto: (XX) XXXXX-XXXX');
    document.getElementById('telefone').classList.add('is-invalid');
    document.getElementById('erroTelefone').textContent = 'Informe o telefone completo.';
  }

  // --- Mostra o resultado ---
  if (erros.length > 0) {
    // TEM ERROS → mostra alerta vermelho
    var listaErros = document.getElementById('listaErros');
    listaErros.innerHTML = '';

    erros.forEach(function(erro) {
      var li = document.createElement('li');
      li.textContent = erro;
      listaErros.appendChild(li);
    });

    document.getElementById('alertaTitulo').textContent =
      erros.length === 1
        ? 'Há 1 campo obrigatório pendente:'
        : 'Há ' + erros.length + ' campos obrigatórios pendentes:';

    document.getElementById('alertaErro').classList.remove('d-none');
    document.getElementById('alertaSucesso').classList.add('d-none');

  } else {
    // SEM ERROS → sucesso! 🎉
    document.getElementById('alertaSucesso').classList.remove('d-none');
    document.getElementById('alertaErro').classList.add('d-none');

    document.getElementById('nome').value = '';
    document.getElementById('email').value = '';
    document.getElementById('telefone').value = '';

    setTimeout(function() {
      document.getElementById('alertaSucesso').classList.add('d-none');
    }, 4000);
  }
});
