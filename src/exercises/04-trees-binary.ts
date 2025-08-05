// ============================================
// EJERCICIOS DE ÁRBOLES BINARIOS
// ============================================

// Definición del nodo para árbol binario
class NodoArbol<T> {
    valor: T;
    izquierdo: NodoArbol<T> | null;
    derecho: NodoArbol<T> | null;

    constructor(valor: T) {
        this.valor = valor;
        this.izquierdo = null;
        this.derecho = null;
    }
}

// Ejercicio 1: Implementar Árbol Binario de Búsqueda
class ArbolBinario<T> {
    private raiz: NodoArbol<T> | null = null;

    // TODO: Implementa el método insertar
    insertar(valor: T): void {
        // Insertar un nuevo nodo en el árbol
    }

    // TODO: Implementa el método buscar
    buscar(valor: T): NodoArbol<T> | null {
        // Buscar un nodo con el valor especificado
        return null;
    }

    // TODO: Implementa el método eliminar
    eliminar(valor: T): boolean {
        // Eliminar un nodo con el valor especificado
        return false;
    }

    // TODO: Implementa el método obtenerAltura
    obtenerAltura(): number {
        // Retornar la altura del árbol
        return 0;
    }

    // TODO: Implementa el método obtenerTamano
    obtenerTamano(): number {
        // Retornar el número de nodos en el árbol
        return 0;
    }
}

// Ejercicio 2: Recorridos del árbol
// Implementa las funciones de recorrido en profundidad

// TODO: Implementa recorrido en orden (inorder)
function recorridoInorder<T>(nodo: NodoArbol<T> | null): T[] {
    // Visitar: izquierdo -> raíz -> derecho
    return [];
}

// TODO: Implementa recorrido en preorden (preorder)
function recorridoPreorder<T>(nodo: NodoArbol<T> | null): T[] {
    // Visitar: raíz -> izquierdo -> derecho
    return [];
}

// TODO: Implementa recorrido en postorden (postorder)
function recorridoPostorder<T>(nodo: NodoArbol<T> | null): T[] {
    // Visitar: izquierdo -> derecho -> raíz
    return [];
}

// Ejercicio 3: Verificar si es un árbol de búsqueda válido
// Implementa una función que verifique si un árbol es un BST válido
function esArbolBusquedaValido<T>(nodo: NodoArbol<T> | null): boolean {
    // TODO: Implementa la lógica aquí
    // Verifica que cada nodo sea mayor que todos los nodos de su subárbol izquierdo
    // y menor que todos los nodos de su subárbol derecho
    return false;
}

// Ejercicio 4: Encontrar el nodo con valor mínimo
// Implementa una función que encuentre el nodo con el valor mínimo
function encontrarMinimo<T>(nodo: NodoArbol<T> | null): NodoArbol<T> | null {
    // TODO: Implementa la lógica aquí
    // En un BST, el mínimo está en el nodo más a la izquierda
    return null;
}

// Ejercicio 5: Encontrar el ancestro común más bajo (LCA)
// Implementa una función que encuentre el ancestro común más bajo de dos nodos
function ancestroComunMasBajo<T>(
    raiz: NodoArbol<T> | null, 
    nodo1: T, 
    nodo2: T
): NodoArbol<T> | null {
    // TODO: Implementa la lógica aquí
    return null;
}

// Ejercicio 6: Verificar si es un árbol balanceado
// Implementa una función que verifique si un árbol está balanceado
function esArbolBalanceado<T>(nodo: NodoArbol<T> | null): boolean {
    // TODO: Implementa la lógica aquí
    // Un árbol está balanceado si las alturas de los subárboles izquierdo y derecho
    // difieren en máximo 1 para cada nodo
    return false;
}

// ============================================
// FUNCIONES DE PRUEBA
// ============================================

function probarArbolBinario() {
    console.log("=== PRUEBAS DE ÁRBOL BINARIO ===");
    const arbol = new ArbolBinario<number>();
    
    // Insertar elementos
    arbol.insertar(5);
    arbol.insertar(3);
    arbol.insertar(7);
    arbol.insertar(1);
    arbol.insertar(9);
    
    console.log(`Tamaño del árbol: ${arbol.obtenerTamano()}`); // Debería ser 5
    console.log(`Altura del árbol: ${arbol.obtenerAltura()}`); // Debería ser 3
    
    // Buscar elementos
    const nodoEncontrado = arbol.buscar(3);
    console.log(`Nodo 3 encontrado: ${nodoEncontrado ? 'Sí' : 'No'}`);
    
    const nodoNoEncontrado = arbol.buscar(10);
    console.log(`Nodo 10 encontrado: ${nodoNoEncontrado ? 'Sí' : 'No'}`);
}

function probarRecorridos() {
    console.log("\n=== PRUEBAS DE RECORRIDOS ===");
    
    // Crear un árbol de prueba
    const raiz = new NodoArbol<number>(1);
    raiz.izquierdo = new NodoArbol<number>(2);
    raiz.derecho = new NodoArbol<number>(3);
    raiz.izquierdo.izquierdo = new NodoArbol<number>(4);
    raiz.izquierdo.derecho = new NodoArbol<number>(5);
    
    console.log("Recorrido Inorder:", recorridoInorder(raiz)); // [4, 2, 5, 1, 3]
    console.log("Recorrido Preorder:", recorridoPreorder(raiz)); // [1, 2, 4, 5, 3]
    console.log("Recorrido Postorder:", recorridoPostorder(raiz)); // [4, 5, 2, 3, 1]
}

function probarArbolBusqueda() {
    console.log("\n=== PRUEBAS DE ÁRBOL DE BÚSQUEDA ===");
    
    // Crear un BST válido
    const bstValido = new NodoArbol<number>(5);
    bstValido.izquierdo = new NodoArbol<number>(3);
    bstValido.derecho = new NodoArbol<number>(7);
    bstValido.izquierdo.izquierdo = new NodoArbol<number>(1);
    bstValido.izquierdo.derecho = new NodoArbol<number>(4);
    
    console.log(`¿Es BST válido?: ${esArbolBusquedaValido(bstValido)}`); // true
    
    // Crear un árbol que no es BST
    const noBST = new NodoArbol<number>(5);
    noBST.izquierdo = new NodoArbol<number>(6); // 6 > 5, no es válido
    noBST.derecho = new NodoArbol<number>(7);
    
    console.log(`¿Es BST válido?: ${esArbolBusquedaValido(noBST)}`); // false
}

function probarMinimo() {
    console.log("\n=== PRUEBAS DE NODO MÍNIMO ===");
    
    const raiz = new NodoArbol<number>(5);
    raiz.izquierdo = new NodoArbol<number>(3);
    raiz.derecho = new NodoArbol<number>(7);
    raiz.izquierdo.izquierdo = new NodoArbol<number>(1);
    raiz.izquierdo.derecho = new NodoArbol<number>(4);
    
    const minimo = encontrarMinimo(raiz);
    console.log(`Valor mínimo: ${minimo?.valor}`); // Debería ser 1
}

// Exportar para uso en otros archivos
export {
    NodoArbol,
    ArbolBinario,
    recorridoInorder,
    recorridoPreorder,
    recorridoPostorder,
    esArbolBusquedaValido,
    encontrarMinimo,
    ancestroComunMasBajo,
    esArbolBalanceado,
    probarArbolBinario,
    probarRecorridos,
    probarArbolBusqueda,
    probarMinimo
}; 