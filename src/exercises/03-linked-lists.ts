// ============================================
// EJERCICIOS DE LISTAS ENLAZADAS
// ============================================

// Definición del nodo para lista enlazada
class Nodo<T> {
    valor: T;
    siguiente: Nodo<T> | null;

    constructor(valor: T) {
        this.valor = valor;
        this.siguiente = null;
    }
}

// Ejercicio 1: Implementar Lista Enlazada Simple
class ListaEnlazada<T> {
    private cabeza: Nodo<T> | null = null;
    private cola: Nodo<T> | null = null;
    private tamano: number = 0;

    // TODO: Implementa el método agregarAlFinal
    agregarAlFinal(valor: T): void {
        const nuevoNodo = new Nodo(valor);

        if (!this.cabeza) {
            // Si la lista está vacía, el nuevo nodo es la cabeza
            this.cabeza = nuevoNodo;
            return;
        }
    
        let actual = this.cabeza;
        while (actual.siguiente) { // mientras haya un siguiente nodo
            actual = actual.siguiente; // avanzamos
        }
    
        actual.siguiente = nuevoNodo; // enlazamos el nuevo nodo
    }

    // TODO: Implementa el método agregarAlInicio
    agregarAlInicio(valor: T): void {
        // Agregar un nuevo nodo al inicio de la lista
        const nuevoNodo = new Nodo(valor);
        nuevoNodo.siguiente = this.cabeza; // el nuevo nodo apunta a la cabeza actual
        this.cabeza = nuevoNodo;
    }

    // TODO: Implementa el método eliminarDelInicio
    eliminarDelInicio(): T | undefined {
        // Eliminar y retornar el primer elemento
        return undefined;
    }

    // TODO: Implementa el método eliminarDelFinal
    eliminarDelFinal(): T | undefined {
        // Eliminar y retornar el último elemento
        return undefined;
    }

    // TODO: Implementa el método buscar
    buscar(valor: T): Nodo<T> | null {
        // Buscar un nodo con el valor especificado
        return null;
    }

    // TODO: Implementa el método obtenerTamano
    obtenerTamano(): number {
        // Retornar el tamaño de la lista
        return 0;
    }

    // TODO: Implementa el método estaVacia
    estaVacia(): boolean {
        // Verificar si la lista está vacía
        return false;
    }

    // TODO: Implementa el método imprimir
    imprimir(): void {
        // Imprimir todos los elementos de la lista
    }
}

// Ejercicio 2: Invertir una lista enlazada
// Implementa una función que invierta una lista enlazada
function invertirLista<T>(lista: ListaEnlazada<T>): ListaEnlazada<T> {
    // TODO: Implementa la lógica aquí
    return new ListaEnlazada<T>();
}

// Ejercicio 3: Detectar ciclo en lista enlazada
// Implementa una función que detecte si hay un ciclo en la lista
function detectarCiclo<T>(lista: ListaEnlazada<T>): boolean {
    // TODO: Implementa la lógica aquí
    // Usa el algoritmo de Floyd (tortuga y liebre)
    return false;
}

// Ejercicio 4: Encontrar el elemento del medio
// Implementa una función que encuentre el elemento del medio de la lista
function encontrarElementoMedio<T>(lista: ListaEnlazada<T>): T | undefined {
    // TODO: Implementa la lógica aquí
    // Usa el algoritmo de dos punteros
    return undefined;
}

// Ejercicio 5: Eliminar duplicados de lista ordenada
// Implementa una función que elimine duplicados de una lista ordenada
function eliminarDuplicadosOrdenados<T>(lista: ListaEnlazada<T>): void {
    // TODO: Implementa la lógica aquí
    // Asume que la lista está ordenada
}

// ============================================
// FUNCIONES DE PRUEBA
// ============================================

function probarListaEnlazada() {
    console.log("=== PRUEBAS DE LISTA ENLAZADA ===");
    const lista = new ListaEnlazada<number>();
    
    // Agregar elementos
    lista.agregarAlFinal(1);
    lista.agregarAlFinal(2);
    lista.agregarAlFinal(3);
    lista.agregarAlInicio(0);
    
    console.log("Lista después de agregar elementos:");
    lista.imprimir(); // Debería mostrar: 0 -> 1 -> 2 -> 3
    
    console.log(`Tamaño: ${lista.obtenerTamano()}`); // Debería ser 4
    
    // Buscar elemento
    const nodoEncontrado = lista.buscar(2);
    console.log(`Elemento 2 encontrado: ${nodoEncontrado ? 'Sí' : 'No'}`);
    
    // Eliminar del inicio
    const eliminadoInicio = lista.eliminarDelInicio();
    console.log(`Elemento eliminado del inicio: ${eliminadoInicio}`); // Debería ser 0
    
    // Eliminar del final
    const eliminadoFinal = lista.eliminarDelFinal();
    console.log(`Elemento eliminado del final: ${eliminadoFinal}`); // Debería ser 3
    
    console.log("Lista después de eliminar elementos:");
    lista.imprimir(); // Debería mostrar: 1 -> 2
}

function probarInvertirLista() {
    console.log("\n=== PRUEBAS DE INVERTIR LISTA ===");
    const lista = new ListaEnlazada<number>();
    
    lista.agregarAlFinal(1);
    lista.agregarAlFinal(2);
    lista.agregarAlFinal(3);
    lista.agregarAlFinal(4);
    
    console.log("Lista original:");
    lista.imprimir(); // 1 -> 2 -> 3 -> 4
    
    const listaInvertida = invertirLista(lista);
    console.log("Lista invertida:");
    listaInvertida.imprimir(); // 4 -> 3 -> 2 -> 1
}

function probarElementoMedio() {
    console.log("\n=== PRUEBAS DE ELEMENTO MEDIO ===");
    const lista = new ListaEnlazada<number>();
    
    lista.agregarAlFinal(1);
    lista.agregarAlFinal(2);
    lista.agregarAlFinal(3);
    lista.agregarAlFinal(4);
    lista.agregarAlFinal(5);
    
    console.log("Lista:");
    lista.imprimir(); // 1 -> 2 -> 3 -> 4 -> 5
    
    const elementoMedio = encontrarElementoMedio(lista);
    console.log(`Elemento del medio: ${elementoMedio}`); // Debería ser 3
}

// Exportar para uso en otros archivos
export {
    Nodo,
    ListaEnlazada,
    invertirLista,
    detectarCiclo,
    encontrarElementoMedio,
    eliminarDuplicadosOrdenados,
    probarListaEnlazada,
    probarInvertirLista,
    probarElementoMedio
}; 