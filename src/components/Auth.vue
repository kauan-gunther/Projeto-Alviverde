<script setup>
import { ref } from 'vue';
import { StorageService } from '../services/StorageService';

const emit = defineEmits(['logado']);
const tela = ref('login');
const mostrarSobre = ref(false);
const form = ref({ nome: '', email: '', senha: '' });

function logar() {
  const user = StorageService.getUser(form.value.email);
  if (user && user.senha === form.value.senha) {
    StorageService.setSession(user);
    emit('logado', user);
  } else {
    alert("Escalação errada! Confira e-mail e senha. 🐷");
  }
}

function cadastrar() {
  if (!form.value.email || !form.value.senha) {
    alert("Preencha os dados, meu cria!");
    return;
  }
  StorageService.saveUser({ ...form.value });
  alert("Contrato assinado! Agora faça o login.");
  tela.value = 'login';
}
</script>

<template>
  <div class="auth-container fade-in">
    <div class="card-verde">
      <img src="https://upload.wikimedia.org/wikipedia/commons/1/10/Palmeiras_logo.svg" class="logo-auth" />
      <h1>PALMEIRAS <span>CHESS</span></h1>

      <div v-if="tela === 'login'" class="form-fade">
        <input v-model="form.email" type="email" placeholder="Seu E-mail" />
        <input v-model="form.senha" type="password" placeholder="Sua Senha" />
        <button class="btn-principal" @click="logar">ENTRAR NO ALLIANZ</button>
        <div class="opcoes-adicionais">
          <p>Novo por aqui? <a @click="mostrarSobre = true">Quem somos?</a></p>
          <p>Sem conta? <a @click="tela = 'cadastro'">Criar Conta</a></p>
        </div>
      </div>

      <div v-if="tela === 'cadastro'" class="form-fade">
        <input v-model="form.nome" placeholder="Nome de Craque" />
        <input v-model="form.email" placeholder="E-mail" />
        <input v-model="form.senha" type="password" placeholder="Senha" />
        <button class="btn-principal" @click="cadastrar">FINALIZAR CONTRATO</button>
        <a @click="tela = 'login'" class="btn-voltar-simples">Voltar</a>
      </div>
    </div>

    <div v-if="mostrarSobre" class="modal-bio fade-in">
      <div class="modal-box">
        <h2>ACADEMIA DE FUTEBOL & TECH</h2>
        <div class="texto-bio">
          <h3>O MAIOR DO BRASIL</h3>
          <p>O Palmeiras é o Campeão do Século!</p>
          <hr />
          <h3>O MESTRE: KAUAN</h3>
          <p>Projeto de elite unindo o Verdão com código.</p>
        </div>
        <button class="btn-fechar" @click="mostrarSobre = false">AVANTI!</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.auth-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background: #000;
}

.card-verde {
  background: rgba(0, 70, 38, 0.9);
  padding: 40px;
  border-radius: 20px;
  border: 2px solid #00ff84;
  text-align: center;
  width: 320px;
  box-shadow: 0 10px 30px rgba(0, 255, 132, 0.2);
}

.logo-auth {
  width: 90px;
  margin-bottom: 15px;
}

h1 {
  color: white;
  font-size: 22px;
}

h1 span {
  color: #00ff84;
}

input {
  width: 100%;
  padding: 12px;
  margin-bottom: 15px;
  background: #002e19;
  border: 1px solid #00a859;
  border-radius: 5px;
  color: white;
  box-sizing: border-box;
}

.btn-principal {
  width: 100%;
  padding: 15px;
  background: #00a859;
  border: none;
  border-radius: 5px;
  color: white;
  font-weight: bold;
  cursor: pointer;
}

.btn-principal:hover {
  background: #00ff84;
  color: #000;
}

.modal-bio {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.9);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal-box {
  background: #042414;
  padding: 30px;
  border-radius: 15px;
  border: 2px solid #00ff84;
  max-width: 400px;
  color: white;
}

.opcoes-adicionais {
  margin-top: 15px;
  font-size: 14px;
}

.opcoes-adicionais a {
  color: #00ff84;
  cursor: pointer;
  text-decoration: underline;
}

.btn-fechar {
  background: #00ff84;
  color: #000;
  border: none;
  padding: 10px 20px;
  border-radius: 5px;
  margin-top: 15px;
  cursor: pointer;
  font-weight: bold;
}

.fade-in {
  animation: fadeIn 0.5s;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
</style>
