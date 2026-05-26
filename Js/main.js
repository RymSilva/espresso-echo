// Banco de músicas por gênero
const generos = [
  {
    nome: 'Lo-fi Hip Hop',
    musicas: [
      { titulo: 'Rainy Night Study', artista: 'ChilledCow' },
      { titulo: 'Midnight Breeze',   artista: 'Jinsang'    },
      { titulo: 'Coffee Shop',       artista: 'Idealism'   }
    ]
  },
  {
    nome: 'Rock',
    musicas: [
      { titulo: 'Back in Black',   artista: 'AC/DC'         },
      { titulo: 'Bohemian Rhapsody', artista: 'Queen'       },
      { titulo: 'Smells Like Teen Spirit', artista: 'Nirvana' }
    ]
  },
  {
    nome: 'Trilhas de Jogo',
    musicas: [
      { titulo: 'Geralt of Rivia', artista: 'The Witcher 3' },
      { titulo: 'Dragonborn',      artista: 'Skyrim'        },
      { titulo: 'Ezio\'s Family',  artista: 'Assassin\'s Creed' }
    ]
  }
];

let generoAtual = 0;
let musicaAtual = 0;
let tocando = true;

function atualizar() {
  const g = generos[generoAtual];
  const m = g.musicas[musicaAtual];

  document.getElementById('genero').textContent  = g.nome;
  document.getElementById('musica').textContent  = m.titulo;
  document.getElementById('artista').textContent = m.artista;

  // Atualiza botões de gênero
  document.querySelectorAll('.gen-btn').forEach((btn, i) => {
    btn.classList.toggle('ativo', i === generoAtual);
  });

  // Reinicia barra de progresso
  const prog = document.getElementById('progresso');
  prog.style.animation = 'none';
  prog.offsetHeight; // força reflow
  prog.style.animation = '';

  // Controla animação do disco
  const disco = document.querySelector('.disco');
  disco.style.animationPlayState = tocando ? 'running' : 'paused';

  // Atualiza botão play/pause
  document.querySelector('.ctrl-play').textContent = tocando ? '⏸' : '▶';
}

function togglePlay() {
  tocando = !tocando;
  atualizar();
}

function proxima() {
  musicaAtual = (musicaAtual + 1) % generos[generoAtual].musicas.length;
  atualizar();
}

function anterior() {
  const total = generos[generoAtual].musicas.length;
  musicaAtual = (musicaAtual - 1 + total) % total;
  atualizar();
}

function trocarGenero(i) {
  generoAtual = i;
  musicaAtual = 0;
  atualizar();
}
// Modal de adicionar cards
let secaoAtiva = '';

function abrirModal(secao) {
  secaoAtiva = secao;
  document.getElementById('modal').classList.add('aberto');
  document.getElementById('input-emoji').value = '';
  document.getElementById('input-titulo').value = '';
  document.getElementById('input-desc').value = '';
}

function fecharModal() {
  document.getElementById('modal').classList.remove('aberto');
}

function salvarCard() {
  const emoji  = document.getElementById('input-emoji').value  || '⭐';
  const titulo = document.getElementById('input-titulo').value || 'Novo item';
  const desc   = document.getElementById('input-desc').value   || '';

  const container = document.getElementById('cards-' + secaoAtiva);

  const card = document.createElement('div');
  card.classList.add('card');
  card.innerHTML = `
    <span class="card-emoji">${emoji}</span>
    <h3>${titulo}</h3>
    <p>${desc}</p>
  `;

  container.appendChild(card);
  fecharModal();
}

// Fecha modal clicando fora
document.getElementById('modal').addEventListener('click', function(e) {
  if (e.target === this) fecharModal();
});