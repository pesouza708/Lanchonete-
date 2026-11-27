// =====================================================
// JavaScript da Hamburgueria Sabor da Vila
// Conteúdos usados: prompt, variáveis, if, arrays, objetos,
// funções, querySelector, textContent, addEventListener,
// localStorage, Date e laços (forEach / map / reduce).
// =====================================================

// -----------------------------------------------------
// BLOCO 1: CONFIGURAÇÕES (mude aqui sem medo)
// -----------------------------------------------------
const NUMERO_WHATSAPP = "5511999999999"; // TROQUE: número da lanchonete com DDI+DDD
const TAXA_ENTREGA = 6;                   // valor da entrega
const FRETE_GRATIS_ACIMA = 100;           // frete grátis a partir deste valor
const CUPONS = {                          // cupom: porcentagem de desconto
  VILA10: 0.10,
  GOURMET15: 0.15
};

// Promoção de cada dia da semana (0 = domingo ... 6 = sábado)
const PROMOCOES = [
  { titulo: "Domingo em família",  texto: "Peça 3 burgers e ganhe uma porção de batata rústica." },
  { titulo: "Segunda de descanso", texto: "Hoje estamos fechados. Amanhã tem burger novo na chapa!" },
  { titulo: "Terça do Smash",      texto: "Smash Duplo com 15% de desconto. Use o cupom GOURMET15." },
  { titulo: "Quarta do Clássico",  texto: "Vila Classic + batata rústica com preço especial. Use VILA10." },
  { titulo: "Quinta da Costela",   texto: "Costela BBQ acompanha uma limonada da casa. Use VILA10." },
  { titulo: "Sexta Gourmet",       texto: "Bacon Trufado com 10% de desconto. Use o cupom VILA10." },
  { titulo: "Sábado de Burger",    texto: "Na compra de 2 burgers, a segunda limonada é por nossa conta." }
];

// -----------------------------------------------------
// BLOCO 2: O CARDÁPIO (uma lista de objetos)
// As fotos ficam na pasta imagens/. Para trocar uma foto,
// basta salvar a nova com o mesmo nome do campo "foto".
// -----------------------------------------------------
const cardapio = [
  {
    id: "vila-classic", nome: "Vila Classic", categoria: "classicos", preco: 32.90, emoji: "🍔",
    foto: "hamburguer-1.jpg", etiqueta: "Mais pedido",
    descricao: "Blend 180g, cheddar inglês, alface americana, tomate, picles e maionese da casa no brioche."
  },
  {
    id: "smash-duplo", nome: "Smash Duplo", categoria: "classicos", preco: 36.90, emoji: "🍔",
    foto: "hamburguer-2.jpg", etiqueta: "",
    descricao: "Dois smashes de 90g, cheddar duplo, cebola caramelizada e molho especial."
  },
  {
    id: "bacon-trufado", nome: "Bacon Trufado", categoria: "especiais", preco: 44.90, emoji: "🥓",
    foto: "hamburguer-3.jpg", etiqueta: "Chef",
    descricao: "Blend 180g, bacon crocante, queijo prato, cebola roxa e maionese de trufas."
  },
  {
    id: "costela-bbq", nome: "Costela BBQ", categoria: "especiais", preco: 46.90, emoji: "🔥",
    foto: "hamburguer-4.jpg", etiqueta: "",
    descricao: "Hambúrguer de costela 180g, provolone, cebola crispy e barbecue defumado."
  },
  {
    id: "gorgonzola-figo", nome: "Gorgonzola & Figo", categoria: "especiais", preco: 48.90, emoji: "🧀",
    foto: "hamburguer-5.jpg", etiqueta: "Novo",
    descricao: "Blend 180g, creme de gorgonzola, geleia de figo, rúcula e nozes caramelizadas."
  },
  {
    id: "veggie-cogumelos", nome: "Veggie Cogumelos", categoria: "vegetariano", preco: 34.90, emoji: "🍄",
    foto: "hamburguer-6.jpg", etiqueta: "",
    descricao: "Burger de grão-de-bico e cogumelos, queijo coalho grelhado, rúcula e maionese verde."
  },
  {
    id: "batata-rustica", nome: "Batata rústica", categoria: "acompanhamentos", preco: 18.90, emoji: "🍟",
    foto: "", etiqueta: "",
    descricao: "Batatas com casca, alecrim e sal de parrilla. Acompanha molho da casa."
  },
  {
    id: "onion-rings", nome: "Onion rings", categoria: "acompanhamentos", preco: 21.90, emoji: "🧅",
    foto: "", etiqueta: "",
    descricao: "Anéis de cebola empanados e crocantes com molho barbecue."
  },
  {
    id: "limonada", nome: "Limonada da casa", categoria: "bebidas", preco: 12.90, emoji: "🍋",
    foto: "", etiqueta: "",
    descricao: "Limão siciliano, hortelã e um toque de gengibre. 400ml."
  },
  {
    id: "cerveja", nome: "Cerveja artesanal", categoria: "bebidas", preco: 24.90, emoji: "🍺",
    foto: "", etiqueta: "",
    descricao: "Pale ale da região, gelada. 355ml."
  }
];

const CATEGORIAS = [
  { chave: "todos", rotulo: "Todos" },
  { chave: "classicos", rotulo: "Clássicos" },
  { chave: "especiais", rotulo: "Especiais" },
  { chave: "vegetariano", rotulo: "Vegetariano" },
  { chave: "acompanhamentos", rotulo: "Acompanhamentos" },
  { chave: "bebidas", rotulo: "Bebidas" }
];

// -----------------------------------------------------
// BLOCO 3: VARIÁVEIS DO PEDIDO (o "estado" do site)
// -----------------------------------------------------
let carrinho = {};          // exemplo: { "vila-classic": 2, "limonada": 1 }
let cupomAtivo = "";        // nome do cupom aplicado
let filtroAtual = "todos";  // categoria selecionada
let nome = "";              // nome do visitante

// -----------------------------------------------------
// BLOCO 4: ELEMENTOS DA PÁGINA (querySelector)
// -----------------------------------------------------
const topo = document.querySelector("#topo");
const boasVindas = document.querySelector("#boasVindas");
const statusLoja = document.querySelector("#statusLoja");
const filtros = document.querySelector("#filtros");
const grade = document.querySelector("#gradeCardapio");

const contador = document.querySelector("#contador");
const listaPedido = document.querySelector("#listaPedido");
const recado = document.querySelector("#recado");
const subtotalEl = document.querySelector("#subtotal");
const descontoEl = document.querySelector("#desconto");
const linhaDesconto = document.querySelector("#linhaDesconto");
const entregaValorEl = document.querySelector("#entregaValor");
const totalEl = document.querySelector("#total");
const freteDica = document.querySelector("#freteDica");

const gaveta = document.querySelector("#gaveta");
const fundoEscuro = document.querySelector("#fundoEscuro");
const blocoFormulario = document.querySelector("#blocoFormulario");
const campoNome = document.querySelector("#campoNome");
const campoEndereco = document.querySelector("#campoEndereco");
const campoEnderecoBloco = document.querySelector("#campoEnderecoBloco");
const campoObs = document.querySelector("#campoObs");
const campoCupom = document.querySelector("#campoCupom");
const msgCupom = document.querySelector("#msgCupom");

const modal = document.querySelector("#modal");
const modalTitulo = document.querySelector("#modalTitulo");
const modalResumo = document.querySelector("#modalResumo");
const linkWhats = document.querySelector("#linkWhats");
const toast = document.querySelector("#toast");

// -----------------------------------------------------
// BLOCO 5: FUNÇÕES AUXILIARES
// -----------------------------------------------------

// Transforma 24.9 em "R$ 24,90"
function formatar(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

// Procura um produto do cardápio pelo id
function buscarProduto(id) {
  return cardapio.find(function (produto) {
    return produto.id === id;
  });
}

// Soma todas as quantidades do carrinho
function quantidadeTotal() {
  let soma = 0;
  Object.values(carrinho).forEach(function (qtd) {
    soma = soma + qtd;
  });
  return soma;
}

// Faz todas as contas do pedido de uma vez
function calcularPedido() {
  let subtotal = 0;
  Object.keys(carrinho).forEach(function (id) {
    subtotal = subtotal + buscarProduto(id).preco * carrinho[id];
  });

  let porcentagem = cupomAtivo ? CUPONS[cupomAtivo] : 0;
  let desconto = subtotal * porcentagem;
  let base = subtotal - desconto;

  let tipo = document.querySelector('input[name="entrega"]:checked').value;
  let entrega = 0;
  if (tipo === "entrega" && subtotal > 0 && base < FRETE_GRATIS_ACIMA) {
    entrega = TAXA_ENTREGA;
  }

  return { subtotal, desconto, entrega, total: base + entrega, tipo, base };
}

// Aviso rápido que aparece e some sozinho
let temporizadorToast;
function mostrarAviso(mensagem) {
  toast.textContent = mensagem;
  toast.classList.add("visivel");
  clearTimeout(temporizadorToast);
  temporizadorToast = setTimeout(function () {
    toast.classList.remove("visivel");
  }, 2200);
}

// Guarda o pedido no navegador (assim não se perde ao recarregar)
function salvar() {
  try {
    localStorage.setItem("vila-pedido", JSON.stringify({ carrinho: carrinho, cupom: cupomAtivo }));
  } catch (erro) {
    // se o navegador não deixar salvar, o site continua funcionando
  }
}

function carregar() {
  try {
    let dados = JSON.parse(localStorage.getItem("vila-pedido"));
    if (dados && dados.carrinho) {
      // só aceita produtos que ainda existem no cardápio
      Object.keys(dados.carrinho).forEach(function (id) {
        if (buscarProduto(id) && dados.carrinho[id] > 0) {
          carrinho[id] = dados.carrinho[id];
        }
      });
      if (dados.cupom && CUPONS[dados.cupom]) {
        cupomAtivo = dados.cupom;
      }
    }
  } catch (erro) {
    carrinho = {};
  }
}

// -----------------------------------------------------
// BLOCO 6: NOME DO VISITANTE (prompt)
// -----------------------------------------------------
function perguntarNome() {
  let guardado = "";
  try { guardado = localStorage.getItem("vila-nome") || ""; } catch (erro) {}

  if (guardado !== "") {
    nome = guardado;
    return;
  }

  let resposta = prompt("Bem-vindo à Sabor da Vila! Qual é o seu nome?");

  // Se cancelar ou deixar em branco, chamamos de visitante
  if (resposta === null || resposta.trim() === "") {
    nome = "visitante";
  } else {
    nome = resposta.trim();
    try { localStorage.setItem("vila-nome", nome); } catch (erro) {}
  }
}

// -----------------------------------------------------
// BLOCO 7: LOJA ABERTA OU FECHADA
// Funcionamos de terça a domingo, das 18h às 23h.
// -----------------------------------------------------
function atualizarStatusLoja() {
  let agora = new Date();
  let dia = agora.getDay();
  let hora = agora.getHours();
  let aberto = dia !== 1 && hora >= 18 && hora < 23;

  statusLoja.textContent = aberto ? "● Aberto agora" : "● Fechado agora";
  statusLoja.className = "status " + (aberto ? "aberto" : "fechado");
}

// -----------------------------------------------------
// BLOCO 8: PROMOÇÃO DO DIA
// -----------------------------------------------------
function mostrarPromocaoDoDia() {
  let hoje = new Date().getDay();
  let promo = PROMOCOES[hoje];
  document.querySelector("#promoTitulo").textContent = promo.titulo;
  document.querySelector("#promoTexto").textContent = promo.texto;
}

document.querySelector("#usarCupom").addEventListener("click", function () {
  campoCupom.value = "VILA10";
  aplicarCupom();
  abrirCarrinho();
});

// -----------------------------------------------------
// BLOCO 9: MONTAR O CARDÁPIO NA TELA
// -----------------------------------------------------
function montarFiltros() {
  filtros.innerHTML = "";
  CATEGORIAS.forEach(function (cat) {
    let botao = document.createElement("button");
    botao.className = "filtro" + (cat.chave === filtroAtual ? " ativo" : "");
    botao.textContent = cat.rotulo;
    botao.addEventListener("click", function () {
      filtroAtual = cat.chave;
      montarFiltros();
      montarCardapio();
    });
    filtros.appendChild(botao);
  });
}

function montarCardapio() {
  grade.innerHTML = "";

  let lista = cardapio.filter(function (produto) {
    return filtroAtual === "todos" || produto.categoria === filtroAtual;
  });

  lista.forEach(function (produto, posicao) {
    let cartao = document.createElement("article");
    cartao.className = "cartao";
    cartao.style.animationDelay = posicao * 70 + "ms";

    // Se a foto não existir, o emoji aparece no lugar (onerror)
    let foto = produto.foto
      ? '<img src="imagens/' + produto.foto + '" alt="' + produto.nome + '" loading="lazy" onerror="this.remove()">'
      : "";
    let etiqueta = produto.etiqueta ? '<span class="etiqueta">' + produto.etiqueta + "</span>" : "";

    cartao.innerHTML =
      '<div class="foto">' + etiqueta + "<span>" + produto.emoji + "</span>" + foto + "</div>" +
      '<div class="cartao-corpo">' +
        "<h3>" + produto.nome + "</h3>" +
        "<p>" + produto.descricao + "</p>" +
        '<div class="cartao-base">' +
          '<span class="preco">' + formatar(produto.preco) + "</span>" +
          '<button class="botao-pedido" data-id="' + produto.id + '">+ Adicionar</button>' +
        "</div>" +
        '<div class="no-pedido" data-qtd-id="' + produto.id + '"></div>' +
      "</div>";

    grade.appendChild(cartao);
  });

  atualizarMarcasNosCartoes();
}

// Mostra "2 no seu pedido" embaixo de cada cartão
function atualizarMarcasNosCartoes() {
  document.querySelectorAll("[data-qtd-id]").forEach(function (marca) {
    let qtd = carrinho[marca.dataset.qtdId] || 0;
    marca.textContent = qtd > 0 ? "✓ " + qtd + " no seu pedido" : "";
  });
}

// Um único "ouvinte" para todos os botões de adicionar
grade.addEventListener("click", function (evento) {
  let botao = evento.target.closest("[data-id]");
  if (botao) {
    adicionar(botao.dataset.id);
  }
});

// -----------------------------------------------------
// BLOCO 10: AÇÕES DO PEDIDO
// -----------------------------------------------------
function adicionar(id) {
  carrinho[id] = (carrinho[id] || 0) + 1;
  atualizarTudo();
  mostrarAviso(buscarProduto(id).nome + " adicionado!");
  recado.textContent = buscarProduto(id).nome + " adicionado ao pedido, " + nome + "!";
  verificarQuantidade();
}

function diminuir(id) {
  if (!carrinho[id]) { return; }
  carrinho[id] = carrinho[id] - 1;
  if (carrinho[id] <= 0) {
    delete carrinho[id];
  }
  atualizarTudo();
}

function excluir(id) {
  delete carrinho[id];
  atualizarTudo();
}

// Mensagem especial quando o pedido chega a 5 itens ou mais
function verificarQuantidade() {
  if (quantidadeTotal() >= 5) {
    recado.textContent = "Muito obrigado, " + nome + "! Você já tem 5 itens ou mais no pedido.";
  }
}

function limparPedido() {
  carrinho = {};
  cupomAtivo = "";
  campoCupom.value = "";
  msgCupom.textContent = "";
  campoObs.value = "";
  recado.textContent = "Pedido limpo. Você pode começar novamente.";
  atualizarTudo();
}

// -----------------------------------------------------
// BLOCO 11: CUPOM DE DESCONTO
// -----------------------------------------------------
function aplicarCupom() {
  let codigo = campoCupom.value.trim().toUpperCase();

  if (codigo === "") {
    msgCupom.textContent = "Digite um cupom.";
    msgCupom.className = "nao";
    return;
  }

  if (CUPONS[codigo]) {
    cupomAtivo = codigo;
    msgCupom.textContent = "Cupom " + codigo + " aplicado: " + CUPONS[codigo] * 100 + "% de desconto!";
    msgCupom.className = "ok";
  } else {
    cupomAtivo = "";
    msgCupom.textContent = "Cupom inválido.";
    msgCupom.className = "nao";
  }
  atualizarTudo();
}

document.querySelector("#aplicarCupom").addEventListener("click", aplicarCupom);

// -----------------------------------------------------
// BLOCO 12: DESENHAR O PEDIDO (a função mais importante)
// Sempre que algo muda, chamamos atualizarTudo().
// -----------------------------------------------------
function atualizarTudo() {
  let quantidade = quantidadeTotal();
  let conta = calcularPedido();

  // Contador do topo (com um "pulinho")
  contador.textContent = quantidade;
  contador.classList.remove("pulo");
  void contador.offsetWidth; // reinicia a animação
  contador.classList.add("pulo");

  // Lista de itens
  if (quantidade === 0) {
    listaPedido.innerHTML = '<p class="vazio">Seu pedido está vazio.<br>Escolha um burger no cardápio!</p>';
  } else {
    listaPedido.innerHTML = "";
    Object.keys(carrinho).forEach(function (id) {
      let produto = buscarProduto(id);
      let qtd = carrinho[id];
      let linha = document.createElement("div");
      linha.className = "item-pedido";
      linha.innerHTML =
        "<strong>" + produto.nome + "</strong>" +
        '<span class="valor">' + formatar(produto.preco * qtd) + "</span>" +
        '<div class="controles">' +
          '<button class="qtd-botao" data-acao="menos" data-id="' + id + '" aria-label="Diminuir">−</button>' +
          "<span>" + qtd + "</span>" +
          '<button class="qtd-botao" data-acao="mais" data-id="' + id + '" aria-label="Aumentar">+</button>' +
        "</div>" +
        '<button class="excluir" data-acao="excluir" data-id="' + id + '">remover</button>';
      listaPedido.appendChild(linha);
    });
  }

  // Valores
  subtotalEl.textContent = formatar(conta.subtotal);
  linhaDesconto.hidden = conta.desconto === 0;
  descontoEl.textContent = "- " + formatar(conta.desconto);
  entregaValorEl.textContent = conta.entrega === 0 ? "Grátis" : formatar(conta.entrega);
  totalEl.textContent = formatar(conta.total);

  // Dica de frete grátis
  if (conta.tipo === "entrega" && conta.subtotal > 0) {
    let falta = FRETE_GRATIS_ACIMA - conta.base;
    freteDica.textContent = falta > 0
      ? "Faltam " + formatar(falta) + " para ganhar frete grátis."
      : "Você ganhou frete grátis!";
  } else {
    freteDica.textContent = "";
  }

  // Esconde o formulário quando o pedido está vazio
  blocoFormulario.hidden = quantidade === 0;

  atualizarMarcasNosCartoes();
  salvar();
}

// Botões + e − dentro da gaveta
listaPedido.addEventListener("click", function (evento) {
  let botao = evento.target.closest("[data-acao]");
  if (!botao) { return; }
  let id = botao.dataset.id;
  if (botao.dataset.acao === "mais") { adicionar(id); }
  if (botao.dataset.acao === "menos") { diminuir(id); }
  if (botao.dataset.acao === "excluir") { excluir(id); }
});

// Mostrar o campo de endereço só quando for entrega
document.querySelectorAll('input[name="entrega"]').forEach(function (opcao) {
  opcao.addEventListener("change", function () {
    campoEnderecoBloco.hidden = calcularPedido().tipo !== "entrega";
    atualizarTudo();
  });
});

// -----------------------------------------------------
// BLOCO 13: ABRIR E FECHAR A GAVETA
// -----------------------------------------------------
function abrirCarrinho() {
  campoNome.value = nome === "visitante" ? "" : nome;
  gaveta.classList.add("aberta");
  fundoEscuro.classList.add("aberto");
}

function fecharCarrinho() {
  gaveta.classList.remove("aberta");
  fundoEscuro.classList.remove("aberto");
}

document.querySelector("#abrirCarrinho").addEventListener("click", abrirCarrinho);
document.querySelector("#fecharCarrinho").addEventListener("click", fecharCarrinho);
fundoEscuro.addEventListener("click", fecharCarrinho);
document.querySelector("#limparPedido").addEventListener("click", limparPedido);

document.addEventListener("keydown", function (evento) {
  if (evento.key === "Escape") {
    fecharCarrinho();
    modal.hidden = true;
  }
});

// -----------------------------------------------------
// BLOCO 14: FINALIZAR O PEDIDO
// -----------------------------------------------------
function marcarErro(campo, temErro) {
  campo.closest(".campo").classList.toggle("erro", temErro);
}

document.querySelector("#finalizarPedido").addEventListener("click", function () {
  if (quantidadeTotal() === 0) {
    mostrarAviso("Adicione pelo menos um item.");
    return;
  }

  let conta = calcularPedido();
  let nomeCliente = campoNome.value.trim();
  let endereco = campoEndereco.value.trim();

  // Validações
  let faltaNome = nomeCliente === "";
  let faltaEndereco = conta.tipo === "entrega" && endereco === "";
  marcarErro(campoNome, faltaNome);
  marcarErro(campoEndereco, faltaEndereco);

  if (faltaNome) { mostrarAviso("Informe seu nome."); campoNome.focus(); return; }
  if (faltaEndereco) { mostrarAviso("Informe o endereço de entrega."); campoEndereco.focus(); return; }

  nome = nomeCliente;
  try { localStorage.setItem("vila-nome", nome); } catch (erro) {}

  // Número do pedido (4 dígitos sorteados)
  let numeroPedido = "#" + Math.floor(1000 + Math.random() * 9000);

  // Monta o texto do resumo, linha por linha
  let linhas = [];
  linhas.push("Cliente: " + nome);
  linhas.push("");
  Object.keys(carrinho).forEach(function (id) {
    let produto = buscarProduto(id);
    linhas.push(carrinho[id] + "x " + produto.nome + " — " + formatar(produto.preco * carrinho[id]));
  });
  linhas.push("");
  linhas.push("Subtotal: " + formatar(conta.subtotal));
  if (conta.desconto > 0) { linhas.push("Desconto (" + cupomAtivo + "): - " + formatar(conta.desconto)); }
  linhas.push("Entrega: " + (conta.entrega === 0 ? "Grátis" : formatar(conta.entrega)));
  linhas.push("TOTAL: " + formatar(conta.total));
  linhas.push("");
  linhas.push(conta.tipo === "entrega" ? "Entrega em: " + endereco : "Retirada no balcão");
  if (campoObs.value.trim() !== "") { linhas.push("Obs.: " + campoObs.value.trim()); }

  let resumo = linhas.join("\n");

  // Mostra a confirmação (textContent evita que alguém injete HTML)
  modalTitulo.textContent = "Pedido " + numeroPedido;
  modalResumo.textContent = resumo;
  linkWhats.href = "https://wa.me/" + NUMERO_WHATSAPP + "?text=" +
    encodeURIComponent("Olá! Quero fazer o pedido " + numeroPedido + ":\n\n" + resumo);

  fecharCarrinho();
  modal.hidden = false;
});

document.querySelector("#novoPedido").addEventListener("click", function () {
  modal.hidden = true;
  limparPedido();
  recado.textContent = "";
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// -----------------------------------------------------
// BLOCO 15: EFEITOS DE ROLAGEM
// -----------------------------------------------------
window.addEventListener("scroll", function () {
  topo.classList.toggle("rolou", window.scrollY > 30);
});

// Elementos com a classe "revelar" aparecem suavemente ao rolar
if ("IntersectionObserver" in window) {
  let observador = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (entrada) {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("visivel");
        observador.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll(".revelar").forEach(function (el) { observador.observe(el); });
} else {
  document.querySelectorAll(".revelar").forEach(function (el) { el.classList.add("visivel"); });
}

// -----------------------------------------------------
// BLOCO 16: INICIAR O SITE
// -----------------------------------------------------
perguntarNome();
boasVindas.textContent = "Olá, " + nome + "! Escolha seu burger favorito e monte seu pedido.";

carregar();
if (cupomAtivo) { campoCupom.value = cupomAtivo; }

atualizarStatusLoja();
setInterval(atualizarStatusLoja, 60000); // confere a cada minuto
mostrarPromocaoDoDia();
montarFiltros();
montarCardapio();
atualizarTudo();
