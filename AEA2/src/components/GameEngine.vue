<template>
  <div class="game-engine">
    <div class="paraules-container">
      <div 
        v-for="(paraula, index) in estatDelJoc.paraules" 
        :key="paraula.id"
        class="paraula"
        :class="{ 'paraula-activa': index === estatDelJoc.indexParaulaActiva }"
      >

        <template v-if="index === estatDelJoc.indexParaulaActiva">
          <span 
            v-for="(lletra, i) in paraula.text.split('')" 
            :key="i"
            :class="getClasseLletra(i)"
          >
            {{ lletra }}
          </span>
        </template>

        <!-- Si no és la paraula activa, mostrem tot el text normal -->
        <template v-else>
          {{ paraula.text }}
        </template>
      </div>
    </div>

    <input 
      type="text" 
      class="text-input"
      v-model="estatDelJoc.textEntrat"
      @input="validarProgres"
      placeholder="Comença a escriure..."
    />

    <div class="teclat">
      <div v-for="(fila, i) in filesDelTeclat" :key="i" class="fila">
        <div 
          v-for="tecla in fila" 
          :key="tecla" 
          class="tecla"
          :class="{ 'tecla-premuda': teclaPremuda === tecla }"
        >
          {{ tecla }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

const estatDelJoc = ref({
  paraules: [
    { id: 1, text: 'component', estat: 'pendent', errors: 0 },
    { id: 2, text: 'reactivitat', estat: 'pendent', errors: 0 },
    { id: 3, text: 'javascript', estat: 'pendent', errors: 0 },
    { id: 4, text: 'framework', estat: 'pendent', errors: 0 },
    { id: 5, text: 'template', estat: 'pendent', errors: 0 }
  ],
  indexParaulaActiva: 0,
  textEntrat: '',
  estadistiques: [],
})

const paraulaActiva = computed(() => {
  return estatDelJoc.value.paraules[estatDelJoc.value.indexParaulaActiva]
})

let tempsIniciParaula = 0

function iniciarCronometreParaula() {
  tempsIniciParaula = Date.now()
}

function getClasseLletra(indexLletra) {
  const textEntrat = estatDelJoc.value.textEntrat
  const lletraCorrecta = paraulaActiva.value.text[indexLletra]

  if (indexLletra < textEntrat.length) {
    return textEntrat[indexLletra] === lletraCorrecta
      ? 'lletra-correcta'
      : 'lletra-incorrecta'
  }
  return ''
}

function validarProgres() {
  const textEntrat = estatDelJoc.value.textEntrat
  const activa = paraulaActiva.value

  if (textEntrat.length === 1 && tempsIniciParaula === 0) {
    iniciarCronometreParaula()
  }

  if (!activa.text.startsWith(textEntrat)) {
    activa.errors++
  }

  if (textEntrat === activa.text) {
    const tempsTrigat = Date.now() - tempsIniciParaula

    estatDelJoc.value.estadistiques.push({
      paraula: activa.text,
      temps: tempsTrigat,
      errors: activa.errors,
    })

    activa.estat = 'completada'
    estatDelJoc.value.indexParaulaActiva++
    estatDelJoc.value.textEntrat = ''
    tempsIniciParaula = 0

    if (estatDelJoc.value.indexParaulaActiva >= estatDelJoc.value.paraules.length) {
      console.log('Joc acabat!', estatDelJoc.value.estadistiques)
    }
  }
}

const filesDelTeclat = ref([
  ['Q','W','E','R','T','Y','U','I','O','P'],
  ['A','S','D','F','G','H','J','K','L'],
  ['Z','X','C','V','B','N','M']
])

const teclaPremuda = ref('')

function handleKeyDown(e) {
  teclaPremuda.value = e.key.toUpperCase()
  setTimeout(() => teclaPremuda.value = '', 100)
}

onMounted(() => window.addEventListener('keydown', handleKeyDown))
onUnmounted(() => window.removeEventListener('keydown', handleKeyDown))
</script>

<style scoped>
.game-engine {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.paraules-container {
  margin-bottom: 20px;
}

.paraula {
  margin: 6px 0;
  font-size: 22px;
}

.paraula-activa {
  font-weight: bold;
  font-size: 24px;
}

.text-input {
  margin: 12px 0;
  padding: 8px 12px;
  font-size: 18px;
  border-radius: 8px;
  border: 1px solid #ccc;
}

.lletra-correcta {
  color: green;
}

.lletra-incorrecta {
  color: red;
}

/* --- TECLAT --- */
.teclat {
  margin-top: 25px;
}
.fila {
  display: flex;
  justify-content: center;
  margin-bottom: 5px;
}
.tecla {
  border: 1px solid #aaa;
  border-radius: 6px;
  padding: 8px 10px;
  margin: 2px;
  transition: background-color 0.1s;
}
.tecla-premuda {
  background-color: lightblue;
}
</style>
            