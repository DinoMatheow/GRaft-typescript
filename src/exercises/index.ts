// ============================================
// ÍNDICE DE EJERCICIOS DE TYPESCRIPT
// ============================================

// Importar todos los módulos de ejercicios
import * as ArraysBasicos from './01-arrays-basics';
import * as PilasColas from './02-stacks-queues';
import * as ListasEnlazadas from './03-linked-lists';
import * as ArbolesBinarios from './04-trees-binary';
import * as AlgoritmosOrdenamiento from './05-sorting-algorithms';
import * as AlgoritmosBusqueda from './06-search-algorithms';
import * as Grafos from './07-graphs';
import * as ProgramacionDinamica from './08-dynamic-programming';

// Función principal para ejecutar todos los ejercicios
function ejecutarTodosLosEjercicios() {
    console.log("🚀 INICIANDO EJERCICIOS DE TYPESCRIPT - ESTRUCTURAS DE DATOS Y ALGORITMOS");
    console.log("=" .repeat(80));
    
    // Ejecutar ejercicios de arrays básicos
    console.log("\n📋 EJERCICIOS DE ARRAYS BÁSICOS");
    console.log("-".repeat(50));
    ArraysBasicos.probarEjerciciosArrays();
    
    // Ejecutar ejercicios de pilas y colas
    console.log("\n📋 EJERCICIOS DE PILAS Y COLAS");
    console.log("-".repeat(50));
    PilasColas.probarPila();
    PilasColas.probarCola();
    PilasColas.probarParentesis();
    PilasColas.probarColaPrioridad();
    
    // Ejecutar ejercicios de listas enlazadas
    console.log("\n📋 EJERCICIOS DE LISTAS ENLAZADAS");
    console.log("-".repeat(50));
    ListasEnlazadas.probarListaEnlazada();
    ListasEnlazadas.probarInvertirLista();
    ListasEnlazadas.probarElementoMedio();
    
    // Ejecutar ejercicios de árboles binarios
    console.log("\n📋 EJERCICIOS DE ÁRBOLES BINARIOS");
    console.log("-".repeat(50));
    ArbolesBinarios.probarArbolBinario();
    ArbolesBinarios.probarRecorridos();
    ArbolesBinarios.probarArbolBusqueda();
    ArbolesBinarios.probarMinimo();
    
    // Ejecutar ejercicios de algoritmos de ordenamiento
    console.log("\n📋 EJERCICIOS DE ALGORITMOS DE ORDENAMIENTO");
    console.log("-".repeat(50));
    AlgoritmosOrdenamiento.probarBubbleSort();
    AlgoritmosOrdenamiento.probarSelectionSort();
    AlgoritmosOrdenamiento.probarInsertionSort();
    AlgoritmosOrdenamiento.probarMergeSort();
    AlgoritmosOrdenamiento.probarQuickSort();
    AlgoritmosOrdenamiento.probarCountingSort();
    AlgoritmosOrdenamiento.probarKesimoElemento();
    AlgoritmosOrdenamiento.compararAlgoritmos();
    
    // Ejecutar ejercicios de algoritmos de búsqueda
    console.log("\n📋 EJERCICIOS DE ALGORITMOS DE BÚSQUEDA");
    console.log("-".repeat(50));
    AlgoritmosBusqueda.probarBusquedaLineal();
    AlgoritmosBusqueda.probarBusquedaBinaria();
    AlgoritmosBusqueda.probarBusquedaInterpolacion();
    AlgoritmosBusqueda.probarBusquedaExponencial();
    AlgoritmosBusqueda.probarBusquedaArrayRotado();
    AlgoritmosBusqueda.probarEncontrarPico();
    AlgoritmosBusqueda.probarElementoFaltante();
    AlgoritmosBusqueda.probarDuplicados();
    AlgoritmosBusqueda.compararAlgoritmosBusqueda();
    
    // Ejecutar ejercicios de grafos
    console.log("\n📋 EJERCICIOS DE GRAFOS");
    console.log("-".repeat(50));
    Grafos.probarGrafo();
    Grafos.probarDFS();
    Grafos.probarBFS();
    Grafos.probarCiclos();
    Grafos.probarCaminoMasCorto();
    Grafos.probarArbolExpansionMinima();
    Grafos.probarComponentesConectadas();
    Grafos.probarBipartito();
    
    // Ejecutar ejercicios de programación dinámica
    console.log("\n📋 EJERCICIOS DE PROGRAMACIÓN DINÁMICA");
    console.log("-".repeat(50));
    ProgramacionDinamica.probarFibonacci();
    ProgramacionDinamica.probarMochila();
    ProgramacionDinamica.probarLCS();
    ProgramacionDinamica.probarLevenshtein();
    ProgramacionDinamica.probarCambioMonedas();
    ProgramacionDinamica.probarLIS();
    ProgramacionDinamica.probarParticionConjunto();
    ProgramacionDinamica.probarMultiplicacionMatrices();
    ProgramacionDinamica.compararRendimiento();
    
    console.log("\n" + "=".repeat(80));
    console.log("✅ TODOS LOS EJERCICIOS HAN SIDO EJECUTADOS");
    console.log("💡 Recuerda implementar las funciones marcadas con TODO para ver los resultados correctos");
    console.log("=".repeat(80));
}

// Función para ejecutar ejercicios por categoría
function ejecutarPorCategoria(categoria: string) {
    console.log(`🚀 EJECUTANDO EJERCICIOS DE: ${categoria.toUpperCase()}`);
    console.log("=".repeat(60));
    
    switch (categoria.toLowerCase()) {
        case 'arrays':
            ArraysBasicos.probarEjerciciosArrays();
            break;
        case 'pilas':
        case 'colas':
        case 'stacks':
        case 'queues':
            PilasColas.probarPila();
            PilasColas.probarCola();
            PilasColas.probarParentesis();
            PilasColas.probarColaPrioridad();
            break;
        case 'listas':
        case 'linked':
            ListasEnlazadas.probarListaEnlazada();
            ListasEnlazadas.probarInvertirLista();
            ListasEnlazadas.probarElementoMedio();
            break;
        case 'arboles':
        case 'trees':
            ArbolesBinarios.probarArbolBinario();
            ArbolesBinarios.probarRecorridos();
            ArbolesBinarios.probarArbolBusqueda();
            ArbolesBinarios.probarMinimo();
            break;
        case 'ordenamiento':
        case 'sorting':
            AlgoritmosOrdenamiento.probarBubbleSort();
            AlgoritmosOrdenamiento.probarSelectionSort();
            AlgoritmosOrdenamiento.probarInsertionSort();
            AlgoritmosOrdenamiento.probarMergeSort();
            AlgoritmosOrdenamiento.probarQuickSort();
            AlgoritmosOrdenamiento.probarCountingSort();
            AlgoritmosOrdenamiento.probarKesimoElemento();
            AlgoritmosOrdenamiento.compararAlgoritmos();
            break;
        case 'busqueda':
        case 'search':
            AlgoritmosBusqueda.probarBusquedaLineal();
            AlgoritmosBusqueda.probarBusquedaBinaria();
            AlgoritmosBusqueda.probarBusquedaInterpolacion();
            AlgoritmosBusqueda.probarBusquedaExponencial();
            AlgoritmosBusqueda.probarBusquedaArrayRotado();
            AlgoritmosBusqueda.probarEncontrarPico();
            AlgoritmosBusqueda.probarElementoFaltante();
            AlgoritmosBusqueda.probarDuplicados();
            AlgoritmosBusqueda.compararAlgoritmosBusqueda();
            break;
        case 'grafos':
        case 'graphs':
            Grafos.probarGrafo();
            Grafos.probarDFS();
            Grafos.probarBFS();
            Grafos.probarCiclos();
            Grafos.probarCaminoMasCorto();
            Grafos.probarArbolExpansionMinima();
            Grafos.probarComponentesConectadas();
            Grafos.probarBipartito();
            break;
        case 'dinamica':
        case 'dp':
            ProgramacionDinamica.probarFibonacci();
            ProgramacionDinamica.probarMochila();
            ProgramacionDinamica.probarLCS();
            ProgramacionDinamica.probarLevenshtein();
            ProgramacionDinamica.probarCambioMonedas();
            ProgramacionDinamica.probarLIS();
            ProgramacionDinamica.probarParticionConjunto();
            ProgramacionDinamica.probarMultiplicacionMatrices();
            ProgramacionDinamica.compararRendimiento();
            break;
        default:
            console.log("❌ Categoría no reconocida. Categorías disponibles:");
            console.log("   - arrays");
            console.log("   - pilas/colas/stacks/queues");
            console.log("   - listas/linked");
            console.log("   - arboles/trees");
            console.log("   - ordenamiento/sorting");
            console.log("   - busqueda/search");
            console.log("   - grafos/graphs");
            console.log("   - dinamica/dp");
            console.log("   - todos (ejecuta todos los ejercicios)");
    }
}

// Función para mostrar el menú de ayuda
function mostrarAyuda() {
    console.log("📚 EJERCICIOS DE TYPESCRIPT - ESTRUCTURAS DE DATOS Y ALGORITMOS");
    console.log("=".repeat(70));
    console.log("Este proyecto contiene ejercicios prácticos para aprender:");
    console.log("");
    console.log("📋 CATEGORÍAS DE EJERCICIOS:");
    console.log("   1. Arrays Básicos - Manipulación de arrays");
    console.log("   2. Pilas y Colas - Implementación de stacks y queues");
    console.log("   3. Listas Enlazadas - Estructuras de datos lineales");
    console.log("   4. Árboles Binarios - Estructuras de datos jerárquicas");
    console.log("   5. Algoritmos de Ordenamiento - Bubble, Selection, Insertion, etc.");
    console.log("   6. Algoritmos de Búsqueda - Lineal, Binaria, etc.");
    console.log("   7. Grafos - DFS, BFS, Dijkstra, etc.");
    console.log("   8. Programación Dinámica - Fibonacci, Mochila, LCS, etc.");
    console.log("");
    console.log("💡 CÓMO USAR:");
    console.log("   - Implementa las funciones marcadas con TODO");
    console.log("   - Ejecuta las funciones de prueba para verificar tu código");
    console.log("   - Compara tus resultados con los esperados");
    console.log("");
    console.log("🚀 PARA EJECUTAR:");
    console.log("   - ejecutarTodosLosEjercicios() - Ejecuta todos los ejercicios");
    console.log("   - ejecutarPorCategoria('arrays') - Ejecuta ejercicios específicos");
    console.log("   - mostrarAyuda() - Muestra esta información");
    console.log("");
    console.log("🎯 OBJETIVO:");
    console.log("   Practicar y dominar estructuras de datos y algoritmos en TypeScript");
    console.log("=".repeat(70));
}

// Exportar funciones para uso global
export {
    ejecutarTodosLosEjercicios,
    ejecutarPorCategoria,
    mostrarAyuda
};

// Ejecutar automáticamente si este archivo se ejecuta directamente
if (typeof window === 'undefined') {
    // En Node.js, mostrar ayuda por defecto
    mostrarAyuda();
    console.log("\n💡 Para ejecutar todos los ejercicios, llama a: ejecutarTodosLosEjercicios()");
    console.log("💡 Para ejecutar una categoría específica, llama a: ejecutarPorCategoria('arrays')");
} 