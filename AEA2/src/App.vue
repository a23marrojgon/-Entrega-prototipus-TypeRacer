<script setup>
import { ref } from 'vue'
import GameEngine from './components/GameEngine.vue'
import communicationManager from './services/communicationManager.js'

const vistaActual = ref('salaEspera') 
const nomJugador = ref('')
const jugadors = ref([])


function connectarAlServidor() {
  if (!nomJugador.value.trim()) return alert('Introdueix el teu nom!')
  communicationManager.connect(nomJugador.value)
  communicationManager.onUpdatePlayerList((llista) => {
    jugadors.value = llista
  })

  vistaActual.value = 'lobby'
}
</script>

<template>
  <main>
    <div v-if="vistaActual === 'salaEspera'" class="vista-container">
      <h1>Type Racer Royale</h1>
      <input type="text" v-model="nomJugador" placeholder="Introdueix el teu nom" />
      <button @click="connectarAlServidor">Entra al Lobby</button>
    </div>

    <div v-else-if="vistaActual === 'lobby'" class="vista-container">
      <h2>Jugadors Connectats</h2>
      <ul>
        <li v-for="jugador in jugadors" :key="jugador.id">{{ jugador.name }}</li>
      </ul>
      <button @click="vistaActual = 'joc'">Comença a Jugar!</button>
    </div>

    <div v-else-if="vistaActual === 'joc'" class="vista-container">
      <GameEngine />
    </div>
  </main>
</template>

<style scoped>
main {
  text-align: center;
  font-family: system-ui, sans-serif;
  padding: 2rem;
}

.vista-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
}

input {
  padding: 8px;
  border-radius: 6px;
  border: 1px solid #ccc;
  font-size: 16px;
}

button {
  padding: 8px 16px;
  border: none;
  border-radius: 6px;
  background-color: #42b983;
  color: white;
  cursor: pointer;
}

button:hover {
  background-color: #369f6b;
}
</style>
