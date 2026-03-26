<script setup>
import { ref, reactive } from 'vue'
import { Chess } from 'chess.js'

const status = ref('setup')
const p1 = reactive({ nome: '', cor: 'white' })
const p2 = reactive({ nome: '', cor: 'black' })
const vezDe = ref('w')

const chess = new Chess()

const indexParaAn = (i) => {
  const col = String.fromCharCode(97 + (i % 8))
  const row = 8 - Math.floor(i / 8)
  return col + row
}

const anParaIndex = (an) => {
  const col = an.charCodeAt(0) - 97
  const row = 8 - parseInt(an[1])
  return row * 8 + col
}

const mapearTabuleiro = () => {
  const t = Array(64).fill(null)
  const board = chess.board()
  const simbolos = {
    p: { w: '♙', b: '♟' },
    r: { w: '♖', b: '♜' },
    n: { w: '♘', b: '♞' },
    b: { w: '♗', b: '♝' },
    q: { w: '♕', b: '♛' },
    k: { w: '♔', b: '♚' },
  }

  board.forEach((linha, i) => {
    linha.forEach((casa, j) => {
      if (casa) {
        t[i * 8 + j] = simbolos[casa.type][casa.color]
      }
    })
  })
  return t
}

const tabuleiro = ref(mapearTabuleiro())
const casaSelecionada = ref(null)
const movimentosValidos = ref([])

function iniciarDuelo(corP1) {
  if (!p1.nome || !p2.nome) {
    alert('Kauan, bota o nome dos dois jogadores aí, parça! 🐷')
    return
  }
  p1.cor = corP1
  p2.cor = corP1 === 'white' ? 'black' : 'white'
  status.value = 'match'
}

function limparSelecao() {
  casaSelecionada.value = null
  movimentosValidos.value = []
}

function gerenciarClique(index) {
  const coords = indexParaAn(index)

  if (casaSelecionada.value !== null) {
    try {
      const move = chess.move({
        from: indexParaAn(casaSelecionada.value),
        to: coords,
        promotion: 'q',
      })

      if (move) {
        tabuleiro.value = mapearTabuleiro()
        vezDe.value = chess.turn()
        limparSelecao()
        return
      }
    } catch {
      alert('Esse movimento não pode pae!')
    }
  }

  const moves = chess.moves({ square: coords, verbose: true })
  if (moves.length > 0 || chess.get(coords)) {
    casaSelecionada.value = index
    movimentosValidos.value = moves.map((m) => anParaIndex(m.to))
  } else {
    limparSelecao()
  }
}

function resetar() {
  chess.reset()
  status.value = 'setup'
  tabuleiro.value = mapearTabuleiro()
  p1.nome = ''
  p2.nome = ''
  limparSelecao()
}

function getClassePeca(peca) {
  if (!peca) return ''
  const brancas = ['♖', '♘', '♗', '♕', '♔', '♙']
  return brancas.includes(peca) ? 'peca-branca' : 'peca-preta'
}
</script>

<template>
  <div class="xadrez-container">
    <div v-if="status === 'setup'" class="config-duelo fade-in">
      <div class="header-setup">
        <img src="https://upload.wikimedia.org/wikipedia/commons/1/10/Palmeiras_logo.svg" />
        <h2>DUELO DE MESTRES</h2>
      </div>

      <div class="inputs">
        <div class="campo">
          <label>JOGADOR 1 (VOCÊ)</label>
          <input v-model="p1.nome" placeholder="Seu nome..." />
        </div>
        <div class="campo">
          <label>JOGADOR 2 (OPONENTE)</label>
          <input v-model="p2.nome" placeholder="Nome do rival..." />
        </div>
      </div>

      <p class="txt-escolha">O Jogador 1 escolhe a cor:</p>
      <div class="botoes-cores">
        <button class="btn-branco" @click="iniciarDuelo('white')">BRANCAS</button>
        <button class="btn-preto" @click="iniciarDuelo('black')">PRETAS</button>
      </div>
    </div>

    <div v-else class="partida-ativa fade-in">
      <div class="info-placar">
        <div
          class="p-box"
          :class="{
            ativo: (vezDe === 'w' && p1.cor === 'white') || (vezDe === 'b' && p1.cor === 'black'),
          }"
        >
          <span class="cor-indicador" :class="p1.cor"></span>
          {{ p1.nome }}
        </div>
        <div class="vs">TURNO: {{ vezDe === 'w' ? 'BRANCAS' : 'PRETAS' }}</div>
        <div
          class="p-box"
          :class="{
            ativo: (vezDe === 'w' && p2.cor === 'white') || (vezDe === 'b' && p2.cor === 'black'),
          }"
        >
          <span class="cor-indicador" :class="p2.cor"></span>
          {{ p2.nome }}
        </div>
      </div>

      <div class="board">
        <div
          v-for="i in 64"
          :key="i"
          class="quadrado"
          :class="[
            (Math.floor((i - 1) / 8) + ((i - 1) % 8)) % 2 === 0 ? 'bege' : 'verde',
            { selecionado: casaSelecionada === i - 1 },
          ]"
          @click="gerenciarClique(i - 1)"
        >
          <span class="peca-chess" :class="getClassePeca(tabuleiro[i - 1])">
            {{ tabuleiro[i - 1] }}
          </span>
          <div v-if="movimentosValidos.includes(i - 1)" class="ponto-movimento"></div>
        </div>
      </div>

      <div class="acoes-jogo">
        <button @click="resetar" class="btn-desistir">RECOMEÇAR TUDO</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.xadrez-container {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  min-height: 600px;
  padding: 10px;
}
.config-duelo {
  background: #042414;
  padding: 40px 20px;
  border: 3px solid #00ff84;
  border-radius: 20px;
  text-align: center;
  width: 100%;
  max-width: 450px;
  box-shadow: 0 0 50px rgba(0, 0, 0, 0.5);
}
.header-setup img {
  width: 70px;
  margin-bottom: 10px;
}
.header-setup h2 {
  color: #fff;
  letter-spacing: 2px;
  margin-bottom: 20px;
  font-size: clamp(1.2rem, 5vw, 1.8rem);
}
.inputs {
  margin-bottom: 25px;
}
.campo {
  margin-bottom: 15px;
  text-align: left;
}
.campo label {
  display: block;
  color: #00ff84;
  font-size: 11px;
  font-weight: 800;
  margin-bottom: 5px;
}
.campo input {
  width: 100%;
  padding: 14px;
  background: #000;
  border: 1px solid #00ff84;
  color: #fff;
  border-radius: 8px;
  outline: none;
}
.txt-escolha {
  color: #888;
  margin-bottom: 15px;
  font-size: 14px;
}
.botoes-cores {
  display: flex;
  gap: 15px;
}
.btn-branco,
.btn-preto {
  flex: 1;
  padding: 15px 5px;
  font-weight: 900;
  border: none;
  cursor: pointer;
  border-radius: 8px;
  transition: 0.2s;
  font-size: 13px;
}
.btn-branco {
  background: #fff;
  color: #000;
}
.btn-preto {
  background: #111;
  color: #fff;
  border: 2px solid #fff;
}
.btn-branco:hover,
.btn-preto:hover {
  transform: scale(1.05);
}
.partida-ativa {
  width: 100%;
  max-width: 540px;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.board {
  display: grid;
  grid-template-columns: repeat(8, minmax(30px, 65px));
  grid-template-rows: repeat(8, minmax(30px, 65px));
  border: 5px solid #042414;
  border-radius: 5px;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.8);
  width: fit-content;
}
.quadrado {
  width: 100%;
  height: 100%;
  aspect-ratio: 1/1;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  cursor: pointer;
}
.bege {
  background: #eeeed2;
}
.verde {
  background: #769656;
}
.selecionado {
  background: rgba(255, 255, 0, 0.5) !important;
}
.peca-chess {
  font-size: clamp(25px, 8vw, 50px);
  z-index: 2;
  user-select: none;
  transition: 0.1s;
}
.peca-branca {
  color: #fff;
  filter: drop-shadow(2px 2px 2px rgba(0, 0, 0, 0.8));
}
.peca-preta {
  color: #000;
  filter: drop-shadow(1px 1px 1px rgba(255, 255, 255, 0.2));
}
.ponto-movimento {
  width: 30%;
  height: 30%;
  background: rgba(0, 255, 132, 0.6);
  border-radius: 50%;
  position: absolute;
  z-index: 1;
  box-shadow: 0 0 10px #00ff84;
}
.info-placar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  margin-bottom: 15px;
  background: #042414;
  padding: 10px 15px;
  border-radius: 12px;
  border: 1px solid #00ff84;
  gap: 5px;
}
.p-box {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 900;
  color: #fff;
  opacity: 0.3;
  font-size: 12px;
}
.p-box.ativo {
  opacity: 1;
  color: #00ff84;
}
.cor-indicador {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  border: 1px solid #fff;
  flex-shrink: 0;
}
.cor-indicador.white {
  background: #fff;
}
.cor-indicador.black {
  background: #000;
}
.vs {
  color: #00ff84;
  font-style: italic;
  font-weight: 900;
  font-size: 10px;
  text-align: center;
}
.btn-desistir {
  margin-top: 20px;
  background: #ff4444;
  color: white;
  border: none;
  padding: 15px;
  border-radius: 8px;
  font-weight: 800;
  cursor: pointer;
  width: 100%;
}
.fade-in {
  animation: fadeIn 0.4s ease-out;
}
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: scale(0.9);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}
</style>
