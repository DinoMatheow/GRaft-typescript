// ============================================
// EJERCICIOS DE GRAFOS
// ============================================

// Definición del nodo para grafo
class NodoGrafo<T> {
    valor: T;
    vecinos: Map<NodoGrafo<T>, number>; // nodo -> peso

    constructor(valor: T) {
        this.valor = valor;
        this.vecinos = new Map();
    }

    agregarVecino(nodo: NodoGrafo<T>, peso: number = 1): void {
        this.vecinos.set(nodo, peso);
    }
}

// Ejercicio 1: Implementar Grafo No Dirigido
class Grafo<T> {
    private nodos: Map<T, NodoGrafo<T>> = new Map();

    // TODO: Implementa el método agregarNodo
    agregarNodo(valor: T): void {
        // Agregar un nuevo nodo al grafo
    }

    // TODO: Implementa el método agregarArista
    agregarArista(origen: T, destino: T, peso: number = 1): void {
        // Agregar una arista entre dos nodos
    }

    // TODO: Implementa el método obtenerNodo
    obtenerNodo(valor: T): NodoGrafo<T> | undefined {
        // Obtener un nodo por su valor
        return undefined;
    }

    // TODO: Implementa el método obtenerNodos
    obtenerNodos(): NodoGrafo<T>[] {
        // Obtener todos los nodos del grafo
        return [];
    }

    // TODO: Implementa el método obtenerAristas
    obtenerAristas(): Array<{origen: T, destino: T, peso: number}> {
        // Obtener todas las aristas del grafo
        return [];
    }
}

// Ejercicio 2: Búsqueda en Profundidad (DFS)
// Implementa el algoritmo de búsqueda en profundidad
function busquedaProfundidad<T>(
    grafo: Grafo<T>, 
    inicio: T, 
    visitados: Set<T> = new Set()
): T[] {
    // TODO: Implementa el algoritmo DFS
    // Retorna el orden de visita de los nodos
    return [];
}

// Ejercicio 3: Búsqueda en Anchura (BFS)
// Implementa el algoritmo de búsqueda en anchura
function busquedaAnchura<T>(grafo: Grafo<T>, inicio: T): T[] {
    // TODO: Implementa el algoritmo BFS
    // Retorna el orden de visita de los nodos
    return [];
}

// Ejercicio 4: Detectar Ciclos en Grafo
// Implementa una función que detecte ciclos en un grafo
function detectarCiclos<T>(grafo: Grafo<T>): boolean {
    // TODO: Implementa la detección de ciclos
    // Usa DFS con colores (blanco, gris, negro)
    return false;
}

// Ejercicio 5: Ordenamiento Topológico
// Implementa el algoritmo de ordenamiento topológico
function ordenamientoTopologico<T>(grafo: Grafo<T>): T[] {
    // TODO: Implementa el ordenamiento topológico
    // Retorna un orden válido de los nodos
    return [];
}

// Ejercicio 6: Camino Más Corto (Dijkstra)
// Implementa el algoritmo de Dijkstra para encontrar el camino más corto
function caminoMasCorto<T>(grafo: Grafo<T>, inicio: T, fin: T): T[] {
    // TODO: Implementa el algoritmo de Dijkstra
    // Retorna el camino más corto entre dos nodos
    return [];
}

// Ejercicio 7: Árbol de Expansión Mínima (Prim)
// Implementa el algoritmo de Prim para encontrar el árbol de expansión mínima
function arbolExpansionMinima<T>(grafo: Grafo<T>): Array<{origen: T, destino: T, peso: number}> {
    // TODO: Implementa el algoritmo de Prim
    // Retorna las aristas del árbol de expansión mínima
    return [];
}

// Ejercicio 8: Componentes Conectados
// Implementa una función que encuentre las componentes conectadas
function componentesConectadas<T>(grafo: Grafo<T>): T[][] {
    // TODO: Implementa la búsqueda de componentes conectadas
    // Retorna un array de arrays, cada uno representa una componente
    return [];
}

// Ejercicio 9: Verificar si es Bipartito
// Implementa una función que verifique si un grafo es bipartito
function esBipartito<T>(grafo: Grafo<T>): boolean {
    // TODO: Implementa la verificación de grafo bipartito
    // Un grafo es bipartito si se puede colorear con 2 colores
    return false;
}

// Ejercicio 10: Encontrar Puntos de Articulación
// Implementa una función que encuentre los puntos de articulación
function puntosArticulacion<T>(grafo: Grafo<T>): T[] {
    // TODO: Implementa la búsqueda de puntos de articulación
    // Un punto de articulación es un nodo que al eliminarlo desconecta el grafo
    return [];
}

// ============================================
// FUNCIONES DE PRUEBA
// ============================================

function crearGrafoEjemplo(): Grafo<number> {
    const grafo = new Grafo<number>();
    
    // Agregar nodos
    for (let i = 0; i < 6; i++) {
        grafo.agregarNodo(i);
    }
    
    // Agregar aristas
    grafo.agregarArista(0, 1, 4);
    grafo.agregarArista(0, 2, 3);
    grafo.agregarArista(1, 2, 1);
    grafo.agregarArista(1, 3, 2);
    grafo.agregarArista(2, 3, 4);
    grafo.agregarArista(2, 4, 3);
    grafo.agregarArista(3, 4, 2);
    grafo.agregarArista(3, 5, 1);
    grafo.agregarArista(4, 5, 6);
    
    return grafo;
}

function probarGrafo() {
    console.log("=== PRUEBAS DE GRAFO ===");
    const grafo = crearGrafoEjemplo();
    
    console.log("Nodos del grafo:");
    const nodos = grafo.obtenerNodos();
    nodos.forEach(nodo => {
        console.log(`Nodo ${nodo.valor}: ${Array.from(nodo.vecinos.keys()).map(v => v.valor).join(', ')}`);
    });
    
    console.log("\nAristas del grafo:");
    const aristas = grafo.obtenerAristas();
    aristas.forEach(arista => {
        console.log(`${arista.origen} -> ${arista.destino} (peso: ${arista.peso})`);
    });
}

function probarDFS() {
    console.log("\n=== PRUEBAS DE BÚSQUEDA EN PROFUNDIDAD ===");
    const grafo = crearGrafoEjemplo();
    
    const recorridoDFS = busquedaProfundidad(grafo, 0);
    console.log(`Recorrido DFS desde nodo 0: [${recorridoDFS}]`);
}

function probarBFS() {
    console.log("\n=== PRUEBAS DE BÚSQUEDA EN ANCHURA ===");
    const grafo = crearGrafoEjemplo();
    
    const recorridoBFS = busquedaAnchura(grafo, 0);
    console.log(`Recorrido BFS desde nodo 0: [${recorridoBFS}]`);
}

function probarCiclos() {
    console.log("\n=== PRUEBAS DE DETECCIÓN DE CICLOS ===");
    const grafo = crearGrafoEjemplo();
    
    const tieneCiclos = detectarCiclos(grafo);
    console.log(`¿El grafo tiene ciclos?: ${tieneCiclos}`);
}

function probarCaminoMasCorto() {
    console.log("\n=== PRUEBAS DE CAMINO MÁS CORTO ===");
    const grafo = crearGrafoEjemplo();
    
    const camino = caminoMasCorto(grafo, 0, 5);
    console.log(`Camino más corto de 0 a 5: [${camino}]`);
}

function probarArbolExpansionMinima() {
    console.log("\n=== PRUEBAS DE ÁRBOL DE EXPANSIÓN MÍNIMA ===");
    const grafo = crearGrafoEjemplo();
    
    const arbol = arbolExpansionMinima(grafo);
    console.log("Aristas del árbol de expansión mínima:");
    arbol.forEach(arista => {
        console.log(`${arista.origen} -> ${arista.destino} (peso: ${arista.peso})`);
    });
}

function probarComponentesConectadas() {
    console.log("\n=== PRUEBAS DE COMPONENTES CONECTADAS ===");
    const grafo = new Grafo<number>();
    
    // Crear un grafo con componentes desconectadas
    for (let i = 0; i < 8; i++) {
        grafo.agregarNodo(i);
    }
    
    // Componente 1: 0-1-2
    grafo.agregarArista(0, 1);
    grafo.agregarArista(1, 2);
    
    // Componente 2: 3-4-5
    grafo.agregarArista(3, 4);
    grafo.agregarArista(4, 5);
    
    // Componente 3: 6-7
    grafo.agregarArista(6, 7);
    
    const componentes = componentesConectadas(grafo);
    console.log("Componentes conectadas:");
    componentes.forEach((componente, i) => {
        console.log(`Componente ${i + 1}: [${componente}]`);
    });
}

function probarBipartito() {
    console.log("\n=== PRUEBAS DE GRAFO BIPARTITO ===");
    const grafo = new Grafo<number>();
    
    // Crear un grafo bipartito
    for (let i = 0; i < 6; i++) {
        grafo.agregarNodo(i);
    }
    
    // Conectar nodos pares con impares
    grafo.agregarArista(0, 1);
    grafo.agregarArista(0, 3);
    grafo.agregarArista(0, 5);
    grafo.agregarArista(2, 1);
    grafo.agregarArista(2, 3);
    grafo.agregarArista(2, 5);
    grafo.agregarArista(4, 1);
    grafo.agregarArista(4, 3);
    grafo.agregarArista(4, 5);
    
    const esBip = esBipartito(grafo);
    console.log(`¿El grafo es bipartito?: ${esBip}`);
}

// Exportar para uso en otros archivos
export {
    NodoGrafo,
    Grafo,
    busquedaProfundidad,
    busquedaAnchura,
    detectarCiclos,
    ordenamientoTopologico,
    caminoMasCorto,
    arbolExpansionMinima,
    componentesConectadas,
    esBipartito,
    puntosArticulacion,
    probarGrafo,
    probarDFS,
    probarBFS,
    probarCiclos,
    probarCaminoMasCorto,
    probarArbolExpansionMinima,
    probarComponentesConectadas,
    probarBipartito
}; 