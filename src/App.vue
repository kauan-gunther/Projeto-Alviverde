<script setup>
import { ref, onMounted, onUnmounted, nextTick } from 'vue'
import Auth from './components/Auth.vue'
import Xadrez from './components/Xadrez.vue'
import { StorageService } from './services/StorageService'
import { YoutubeService } from './services/YoutubeService'

const lider = ref(null)
const verde = ref('home')
const a = ref(null)
const b = ref(null)
const portal = ref(null)

const busca = ref('')
const lista = ref([])
const carregando = ref(false)
const token = ref('')

function teclado(e) {
  if (b.value && (e.key === 'x' || e.key === 'X' || e.key === 'Escape')) {
    fechar()
  }

  if (!lider.value && e.key === 'Enter') {
    const btnLogin = document.querySelector('.auth-container button')
    if (btnLogin) btnLogin.click()
  }
}

onMounted(() => {
  lider.value = StorageService.getSession()
  window.addEventListener('scroll', porco)
  window.addEventListener('keydown', teclado)
})

onUnmounted(() => {
  window.removeEventListener('scroll', porco)
  window.removeEventListener('keydown', teclado)
})

function sucesso(u) {
  lider.value = u
  verde.value = 'home'
}

function sair() {
  StorageService.logout()
  lider.value = null
}

function abrir(id) {
  a.value = id
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function voltar() {
  a.value = null
}

function play(id) {
  b.value = id
}

function fechar() {
  b.value = null
  nextTick(() => {
    portal.value?.focus()
  })
}

async function avanti(nova = true) {
  if (!busca.value || (carregando.value && !nova)) return
  carregando.value = true
  if (nova) {
    lista.value = []
    token.value = ''
    window.scrollTo(0, 0)
  }
  const res = await YoutubeService.buscarConteudo(busca.value, token.value)
  if (res.items) {
    lista.value = [...lista.value, ...res.items]
    token.value = res.nextPageToken || ''
  }
  carregando.value = false
}

function porco() {
  if (verde.value !== 'youtube') return
  const y = window.scrollY
  const v = window.innerHeight
  const h = document.documentElement.scrollHeight
  if (y + v >= h - 300 && !carregando.value && token.value) {
    avanti(false)
  }
}
</script>

<template>
  <div class="palmeiras" tabindex="0" ref="portal">
    <Auth v-if="!lider" @logado="sucesso" />

    <div v-else class="campeao fade">
      <header class="topo">
        <div class="escudo" @click="verde = 'home'; a = null">
          <img src="https://upload.wikimedia.org/wikipedia/commons/1/10/Palmeiras_logo.svg" />
          <div class="perfil hide-m">
            <h2>{{ lider.nome }}</h2>
            <p>IFC ARAQUARI | TÉCNICO TI</p>
          </div>
        </div>

        <nav class="abas">
          <button :class="{ ativo: verde === 'home' }" @click="verde = 'home'; a = null">INICIO</button>
          <button :class="{ ativo: verde === 'xadrez' }" @click="verde = 'xadrez'">XADREZ</button>
          <button :class="{ ativo: verde === 'youtube' }" @click="verde = 'youtube'">YOUTUBE</button>
          <button @click="sair" class="tchau">SAIR</button>
        </nav>
      </header>

      <main class="palco">
        <section v-if="verde === 'home'" class="gramado centro fade">

          <div v-if="!a" class="content-wrapper">
            <div class="hero-card">
              <span class="badge">SISTEMA INTEGRADO 2026</span>
              <h1>AVANTI, PALESTRA! 🐷💚</h1>
              <p>O Portal Oficial do Desenvolvedor Alviverde.</p>
            </div>

            <div class="stats-grid">
              <div class="card-item" @click="abrir('barra')">
                <div class="card-icon">📍</div>
                <h3>LOCALIZAÇÃO</h3>
                <p>Balneário Barra do Sul - SC</p>
                <span class="link-fake">Ver no Mapa →</span>
              </div>

              <div class="card-item" @click="abrir('ifc')">
                <div class="card-icon">🎓</div>
                <h3>IFC ARAQUARI</h3>
                <p>Técnico em Informática</p>
                <span class="link-fake">Ver Instituição →</span>
              </div>

              <div class="card-item" @click="abrir('projeto')">
                <div class="card-icon">💻</div>
                <h3>DEV TECH</h3>
                <p>Vue 3 + Vite + Linux</p>
                <span class="link-fake">Ver Stack →</span>
              </div>

              <div class="card-item" @click="abrir('palmeiras')">
                <div class="card-icon">🏆</div>
                <h3>ACADEMIA</h3>
                <p>Sociedade Esportiva Palmeiras</p>
                <span class="link-fake">Nossa História →</span>
              </div>
            </div>
          </div>

          <div v-else class="pagina-interna fade">
            <button class="btn-voltar" @click="voltar">← VOLTAR AO INÍCIO</button>

            <div v-if="a === 'barra'" class="artigo">
              <div class="img-moldura">
                <img src="https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?auto=format&fit=crop&w=1200&q=80">
              </div>
              <div class="texto-artigo">
                <h2>Cidade do Encanto</h2>
                <p>Barra do Sul é o lar de grandes talentos. A brisa do mar impulsiona a criatividade no código.</p>
              </div>
            </div>

            <div v-if="a === 'ifc'" class="artigo">
              <div class="img-moldura">
                <img src="https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1200&q=80">
              </div>
              <div class="texto-artigo">
                <h2>IFC - Campus Araquari</h2>
                <p>O Instituto Federal Catarinense é referência em ensino técnico de qualidade. No Campus Araquari, o foco é formar profissionais capacitados para o mercado de tecnologia.</p>
                <p>O curso Técnico em Informática Integrado ao Ensino Médio une a base acadêmica com o desenvolvimento de software e infraestrutura, preparando o caminho para o sucesso.</p>
              </div>
            </div>

            <div v-if="a === 'projeto'" class="artigo">
              <div class="img-moldura">
                <img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80">
              </div>
              <div class="texto-artigo">
                <h2>Portal do Desenvolvimento</h2>
                <p>Desenvolvido com Vue.js 3 e Vite, o projeto integra APIs de vídeo, motores de xadrez e uma interface personalizada, focado em performance.</p>
              </div>
            </div>

            <div v-if="a === 'palmeiras'" class="artigo">
              <div class="img-moldura">
                <img src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1200&q=80">
              </div>
              <div class="texto-artigo">
                <h2>O Maior do Brasil</h2>
                <p>Ser Palmeiras é saber que o destino é a vitória. A Academia de Futebol inspira este projeto na organização e na busca pela perfeição técnica.</p>
              </div>
            </div>
          </div>
        </section>

        <section v-if="verde === 'xadrez'" class="gramado centro fade">
          <Xadrez />
        </section>

        <section v-if="verde === 'youtube'" class="gramado fade">
          <div class="busca-area">
            <input v-model="busca" @keyup.enter="avanti(true)" placeholder="Pesquisar no Youtube..." />
            <button @click="avanti(true)">BUSCAR</button>
          </div>

          <div class="grade-youtube">
            <div v-for="v in lista" :key="v.id.videoId" class="v-card-new" @click="play(v.id.videoId)">
              <div class="v-thumb">
                <img :src="v.snippet.thumbnails.high.url" />
                <span v-if="v.snippet.title.toLowerCase().includes('shorts')" class="tag-s">SHORTS</span>
              </div>
              <div class="v-info">
                <h4 class="v-titulo">{{ v.snippet.title }}</h4>
                <p class="v-canal">{{ v.snippet.channelTitle }}</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer class="fim">
        <p>Kauan | IFC Araquari | 2026 🏆</p>
      </footer>
    </div>

    <div v-if="b" class="modal-video fade" @click.self="fechar">
      <div class="video-box">
        <button class="fechar-video" @click="fechar">X</button>
        <div class="aspect-video">
          <iframe :src="'https://www.youtube.com/embed/' + b + '?autoplay=1'" frameborder="0" allowfullscreen></iframe>
        </div>
      </div>
    </div>
  </div>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.palmeiras {
  min-height: 100vh;
  background: #050505;
  color: #fff;
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
  outline: none;
}

.topo {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: clamp(10px, 2vw, 20px) 5%;
  background: #042414;
  border-bottom: 2px solid #00ff84;
  position: sticky;
  top: 0;
  z-index: 100;
}

.escudo img {
  width: clamp(35px, 5vw, 50px);
}

.perfil h2 {
  font-size: 16px;
  color: #00ff84;
}

.perfil p {
  font-size: 10px;
  color: #888;
}

.abas {
  display: flex;
  gap: clamp(5px, 1vw, 15px);
}

.abas button {
  background: none;
  border: 1px solid #00ff84;
  color: #fff;
  padding: 8px 15px;
  border-radius: 6px;
  cursor: pointer;
  font-weight: bold;
  font-size: clamp(10px, 1.2vw, 14px);
}

.abas button.ativo {
  background: #00ff84;
  color: #000;
}

.palco {
  padding: clamp(20px, 5vw, 50px) 5%;
  display: flex;
  justify-content: center;
}

.content-wrapper {
  width: 100%;
  max-width: 1100px;
}

.hero-card {
  text-align: center;
  margin-bottom: clamp(30px, 5vw, 60px);
}

.badge {
  background: #00ff84;
  color: #000;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 10px;
  font-weight: 900;
  letter-spacing: 1px;
}

.hero-card h1 {
  font-size: clamp(28px, 5vw, 50px);
  margin: 20px 0;
  text-shadow: 0 0 20px rgba(0, 255, 132, 0.2);
}

.hero-card p {
  color: #aaa;
  font-size: clamp(14px, 1.5vw, 18px);
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 20px;
  width: 100%;
}

.card-item {
  background: #111;
  padding: clamp(20px, 3vw, 40px);
  border-radius: 15px;
  border: 1px solid #222;
  cursor: pointer;
  transition: 0.4s;
  text-align: center;
}

.card-item:hover {
  border-color: #00ff84;
  transform: translateY(-5px);
  background: #161616;
  box-shadow: 0 20px 40px rgba(0, 255, 132, 0.05);
}

.card-icon {
  font-size: clamp(30px, 4vw, 40px);
  margin-bottom: 20px;
}

.card-item h3 {
  color: #00ff84;
  margin-bottom: 10px;
}

.card-item p {
  color: #eee;
  font-size: 14px;
}

.link-fake {
  display: block;
  margin-top: 20px;
  font-size: 12px;
  color: #00ff84;
  font-weight: bold;
}

.pagina-interna {
  width: 100%;
  max-width: 900px;
}

.btn-voltar {
  background: #222;
  border: none;
  color: #fff;
  padding: 10px 20px;
  border-radius: 5px;
  cursor: pointer;
  margin-bottom: 30px;
  font-weight: bold;
}

.btn-voltar:hover {
  background: #00ff84;
  color: #000;
}

.artigo {
  background: #111;
  border-radius: 25px;
  overflow: hidden;
  border: 1px solid #222;
}

.img-moldura {
  width: 100%;
  height: clamp(180px, 40vh, 400px);
  overflow: hidden;
}

.img-moldura img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.texto-artigo {
  padding: clamp(20px, 5vw, 40px);
}

.texto-artigo h2 {
  color: #00ff84;
  font-size: clamp(22px, 4vw, 32px);
  margin-bottom: 25px;
}

.texto-artigo p {
  color: #ccc;
  line-height: 1.8;
  font-size: clamp(14px, 1.6vw, 17px);
  margin-bottom: 20px;
}

.grade-youtube {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 25px;
}

.v-card-new {
  background: #111;
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
  border: 1px solid #222;
}

.v-thumb {
  width: 100%;
  aspect-ratio: 16/9;
  position: relative;
}

.v-thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.tag-s {
  position: absolute;
  top: 8px;
  right: 8px;
  background: red;
  font-size: 9px;
  padding: 2px 6px;
  font-weight: bold;
  border-radius: 3px;
}

.v-info {
  padding: 12px;
}

.v-titulo {
  font-size: 14px;
  line-height: 1.4;
  height: 2.8em;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  margin-bottom: 8px;
}

.v-canal {
  font-size: 12px;
  color: #888;
}

.modal-video {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0,0,0,0.95);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 2000;
  padding: 15px;
}

.video-box {
  width: 100%;
  max-width: 900px;
}

.aspect-video {
  aspect-ratio: 16/9;
  width: 100%;
}

.aspect-video iframe {
  width: 100%;
  height: 100%;
  border: 2px solid #00ff84;
}

.fechar-video {
  background: #ff4444;
  color: #fff;
  border: none;
  padding: 10px 20px;
  float: right;
  margin-bottom: 10px;
  font-weight: bold;
  cursor: pointer;
}

.fim {
  padding: 60px 0;
  text-align: center;
  opacity: 0.5;
}

.tchau {
  border-color: #ff4444 !important;
  color: #ff4444 !important;
}

.busca-area {
  display: flex;
  gap: 10px;
  margin-bottom: 30px;
}

.busca-area input {
  flex: 1;
  background: #111;
  border: 1px solid #333;
  padding: 12px;
  border-radius: 8px;
  color: #fff;
}

.busca-area button {
  background: #00ff84;
  border: none;
  padding: 0 25px;
  border-radius: 8px;
  font-weight: bold;
  cursor: pointer;
}

.fade {
  animation: fadeIn 0.5s ease;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

@media (max-width: 600px) {
  .hide-m { display: none; }
  .topo { flex-direction: column; gap: 15px; }
}
</style>
