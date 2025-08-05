import './style.css'
import { type } from './topics/01-basic-types'
import { type as type2 } from './topics/02-basic-types'
import { type as type3 } from './topics/03-basic-types'
import { type as type4 } from './topics/04-basic-types'
import { type as type5 } from './topics/05-basic-types'
import { type as type6 } from './topics/06-functions-destructuring'
import { type as type7 } from './topics/07-import-export'
import { type as type8 } from './topics/08-clases'
import { type as type9 } from './topics/09-generics'
import { type as type10 } from './topics/10-decorator'
import { type as type11 } from './topics/11-optional-chaining'

// Importar ejercicios de estructuras de datos y algoritmos
import { 
    ejecutarTodosLosEjercicios, 
    ejecutarPorCategoria, 
    mostrarAyuda 
} from './exercises/index'

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div>
    <a href="https://vitejs.dev" target="_blank">
      <img src="/vite.svg" class="logo" alt="Vite logo" />
    </a>
    <a href="https://www.typescriptlang.org/" target="_blank">
      <img src="/typescript.svg" class="logo vanilla" alt="TypeScript logo" />
    </a>
    <h1>Vite + TypeScript</h1>
    <div class="card">
      <button id="counter" type="button"></button>
    </div>
    <p class="read-the-docs">
      Click on the Vite and TypeScript logos to learn more
    </p>
    
    <!-- Sección de ejercicios -->
    <div class="exercises-section">
      <h2>📚 Ejercicios de TypeScript - Estructuras de Datos y Algoritmos</h2>
      <div class="exercise-buttons">
        <button id="show-help" class="exercise-btn">📖 Mostrar Ayuda</button>
        <button id="run-all" class="exercise-btn">🚀 Ejecutar Todos</button>
        <button id="run-arrays" class="exercise-btn">📋 Arrays</button>
        <button id="run-stacks" class="exercise-btn">📚 Pilas y Colas</button>
        <button id="run-linked" class="exercise-btn">🔗 Listas Enlazadas</button>
        <button id="run-trees" class="exercise-btn">🌳 Árboles</button>
        <button id="run-sorting" class="exercise-btn">📊 Ordenamiento</button>
        <button id="run-search" class="exercise-btn">🔍 Búsqueda</button>
        <button id="run-graphs" class="exercise-btn">🕸️ Grafos</button>
        <button id="run-dp" class="exercise-btn">⚡ Programación Dinámica</button>
      </div>
      <div id="exercise-output" class="exercise-output">
        <p>💡 Haz clic en un botón para ejecutar los ejercicios correspondientes</p>
        <p>📝 Los resultados aparecerán en la consola del navegador</p>
      </div>
    </div>
  </div>
`

setupCounter(document.querySelector<HTMLButtonElement>('#counter')!)

// Configurar eventos para los botones de ejercicios
function setupExerciseButtons() {
    const buttons = {
        'show-help': () => {
            mostrarAyuda();
            updateOutput('Ayuda mostrada en la consola');
        },
        'run-all': () => {
            ejecutarTodosLosEjercicios();
            updateOutput('Todos los ejercicios ejecutados. Revisa la consola.');
        },
        'run-arrays': () => {
            ejecutarPorCategoria('arrays');
            updateOutput('Ejercicios de Arrays ejecutados. Revisa la consola.');
        },
        'run-stacks': () => {
            ejecutarPorCategoria('stacks');
            updateOutput('Ejercicios de Pilas y Colas ejecutados. Revisa la consola.');
        },
        'run-linked': () => {
            ejecutarPorCategoria('linked');
            updateOutput('Ejercicios de Listas Enlazadas ejecutados. Revisa la consola.');
        },
        'run-trees': () => {
            ejecutarPorCategoria('trees');
            updateOutput('Ejercicios de Árboles ejecutados. Revisa la consola.');
        },
        'run-sorting': () => {
            ejecutarPorCategoria('sorting');
            updateOutput('Ejercicios de Ordenamiento ejecutados. Revisa la consola.');
        },
        'run-search': () => {
            ejecutarPorCategoria('search');
            updateOutput('Ejercicios de Búsqueda ejecutados. Revisa la consola.');
        },
        'run-graphs': () => {
            ejecutarPorCategoria('graphs');
            updateOutput('Ejercicios de Grafos ejecutados. Revisa la consola.');
        },
        'run-dp': () => {
            ejecutarPorCategoria('dp');
            updateOutput('Ejercicios de Programación Dinámica ejecutados. Revisa la consola.');
        }
    };

    Object.entries(buttons).forEach(([id, handler]) => {
        const button = document.getElementById(id);
        if (button) {
            button.addEventListener('click', handler);
        }
    });
}

function updateOutput(message: string) {
    const output = document.getElementById('exercise-output');
    if (output) {
        output.innerHTML = `<p>✅ ${message}</p>`;
    }
}

// Configurar el contador original
function setupCounter(element: HTMLButtonElement) {
  let counter = 0
  const setCounter = (count: number) => {
    counter = count
    element.innerHTML = `count is ${counter}`
  }
  element.addEventListener('click', () => setCounter(counter + 1))
  setCounter(0)
}

// Configurar los botones de ejercicios cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    setupExerciseButtons();
    
    // Mostrar ayuda inicial
    console.log("🚀 Bienvenido a los Ejercicios de TypeScript!");
    console.log("💡 Abre la consola del navegador para ver los resultados");
    console.log("📚 Usa los botones para ejecutar diferentes categorías de ejercicios");
});
 