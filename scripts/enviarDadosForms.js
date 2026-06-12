function mostrarDadosForm(event) {
  event.preventDefault();

  let nome = document.getElementById("nome").value;
  let email = document.getElementById("email").value;
  let telefone = document.getElementById("telefone").value;
  let endereco = document.getElementById("endereco").value;
  let dataNascimento = document.getElementById("data").value;
  let mensagem = document.getElementById("mensagem").value;
  let assunto = document.getElementById("assunto");
  let assuntoSelecionado = assunto.options[assunto.selectedIndex].text;
  let novidades = document.getElementById("novidades").checked;

  if (telefone == "") {
    telefone = "Não informado";
  }

  if (endereco == "") {
    endereco = "Não informado";
  }

  if (mensagem == "") {
    mensagem = "Não informada";
  }

  if (dataNascimento != "") {
    let partes = dataNascimento.split("-");
    let data = new Date(partes[0], partes[1] - 1, partes[2]);
    dataNascimento = data.toLocaleDateString("pt-BR");
  } else {
    dataNascimento = "Não informada";
  }

  document.getElementById("confNome").innerText = nome;
  document.getElementById("confEmail").innerText = email;
  document.getElementById("confTelefone").innerText = telefone;
  document.getElementById("confEndereco").innerText = endereco;
  document.getElementById("confData").innerText = dataNascimento;
  document.getElementById("confAssunto").innerText = assuntoSelecionado;
  document.getElementById("confMensagem").innerText = mensagem;
  document.getElementById("confNovidades").innerText = novidades ? "Sim" : "Não";

  document.getElementById("confirmacao").hidden = false;
}

function confirmarDados() {
  alert("Dados enviados com sucesso!");
  document.getElementById("formContato").reset();
  document.getElementById("confirmacao").hidden = true;
}

document.getElementById("formContato").addEventListener("submit", mostrarDadosForm);
document.getElementById("btnConfirmar").addEventListener("click", confirmarDados);
