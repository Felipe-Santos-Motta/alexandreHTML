let carros = [];

function login() {
  let user = document.getElementById("user").value;
  let pass = document.getElementById("pass").value;

  if (user === "admin" && pass === "123") {
    document.getElementById("login").classList.add("hidden");
    document.getElementById("sistema").classList.remove("hidden");
  } else {
    alert("Login inválido");
  }
}

function addCarro() {
  let modelo = document.getElementById("modelo").value;
  let marca = document.getElementById("marca").value;
  let acessorios = document.getElementById("acessorios").value;

  let carro = {
    modelo,
    marca,
    acessorios
  };

  carros.push(carro);
  atualizarLista();
}

function atualizarLista() {
  let lista = document.getElementById("listaCarros");
  lista.innerHTML = "";

  carros.forEach((carro, index) => {
    let li = document.createElement("li");

    li.innerHTML = `
      ${carro.modelo} - ${carro.marca} (${carro.acessorios})
      <br>
      <button onclick="editarCarro(${index})">Editar</button>
      <button onclick="removerCarro(${index})">Remover</button>
    `;

    lista.appendChild(li);
  });
}

function removerCarro(index) {
  carros.splice(index, 1);
  atualizarLista();
}

function editarCarro(index) {
  let novoModelo = prompt("Novo modelo:");
  let novaMarca = prompt("Nova marca:");
  let novosAcessorios = prompt("Novos acessórios:");

  if (novoModelo) carros[index].modelo = novoModelo;
  if (novaMarca) carros[index].marca = novaMarca;
  if (novosAcessorios) carros[index].acessorios = novosAcessorios;

  atualizarLista();
}