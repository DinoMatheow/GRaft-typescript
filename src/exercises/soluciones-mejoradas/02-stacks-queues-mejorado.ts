// ============================================
// EJERCICIOS DE PILAS Y COLAS - SOLUCIÓN MEJORADA
// ============================================

// ============================================
// INTERFACES Y TIPOS
// ============================================

/**
 * Interfaz para estructuras de datos básicas
 */
interface IDataStructure<T> {
    isEmpty(): boolean;
    size(): number;
}

/**
 * Interfaz para pilas
 */
interface IStack<T> extends IDataStructure<T> {
    push(elemento: T): void;
    pop(): T | undefined;
    peek(): T | undefined;
}

/**
 * Interfaz para colas
 */
interface IQueue<T> extends IDataStructure<T> {
    enqueue(elemento: T): void;
    dequeue(): T | undefined;
    front(): T | undefined;
}

// ============================================
// EJERCICIO 1: IMPLEMENTACIÓN DE PILA (STACK)
// ============================================

/**
 * Implementación optimizada de una Pila (Stack)
 * Complejidad temporal: O(1) para todas las operaciones
 */
class Pila<T> implements IStack<T> {
    private elementos: T[] = [];
    private _size: number = 0;

    push(elemento: T): void {
        this.elementos.push(elemento);
        this._size++;
    }

    pop(): T | undefined {
        if (this.isEmpty()) return undefined;
        this._size--;
        return this.elementos.pop();
    }

    peek(): T | undefined {
        return this.isEmpty() ? undefined : this.elementos[this._size - 1];
    }

    isEmpty(): boolean {
        return this._size === 0;
    }

    size(): number {
        return this._size;
    }

    toArray(): T[] {
        return [...this.elementos];
    }

    clear(): void {
        this.elementos = [];
        this._size = 0;
    }
}

// ============================================
// EJERCICIO 2: IMPLEMENTACIÓN DE COLA (QUEUE)
// ============================================

/**
 * Implementación optimizada de una Cola (Queue)
 * Complejidad temporal: O(1) para enqueue, O(n) para dequeue
 */
class Cola<T> implements IQueue<T> {
    private elementos: T[] = [];
    private _size: number = 0;

    enqueue(elemento: T): void {
        this.elementos.push(elemento);
        this._size++;
    }

    dequeue(): T | undefined {
        if (this.isEmpty()) return undefined;
        this._size--;
        return this.elementos.shift();
    }

    front(): T | undefined {
        return this.isEmpty() ? undefined : this.elementos[0];
    }

    isEmpty(): boolean {
        return this._size === 0;
    }

    size(): number {
        return this._size;
    }

    toArray(): T[] {
        return [...this.elementos];
    }

    clear(): void {
        this.elementos = [];
        this._size = 0;
    }
}

// ============================================
// EJERCICIO 3: COLA CIRCULAR OPTIMIZADA
// ============================================

/**
 * Cola Circular para optimizar operaciones dequeue a O(1)
 */
class ColaCircular<T> implements IQueue<T> {
    private elementos: (T | undefined)[] = [];
    private frente: number = 0;
    private final: number = 0;
    private _size: number = 0;
    private capacidad: number;

    constructor(capacidad: number = 10) {
        this.capacidad = capacidad;
        this.elementos = new Array(capacidad);
    }

    enqueue(elemento: T): void {
        if (this._size === this.capacidad) {
            this.redimensionar();
        }
        
        this.elementos[this.final] = elemento;
        this.final = (this.final + 1) % this.capacidad;
        this._size++;
    }

    dequeue(): T | undefined {
        if (this.isEmpty()) return undefined;

        const elemento = this.elementos[this.frente];
        this.elementos[this.frente] = undefined;
        this.frente = (this.frente + 1) % this.capacidad;
        this._size--;
        
        return elemento;
    }

    front(): T | undefined {
        return this.isEmpty() ? undefined : this.elementos[this.frente];
    }

    isEmpty(): boolean {
        return this._size === 0;
    }

    size(): number {
        return this._size;
    }

    private redimensionar(): void {
        const nuevaCapacidad = this.capacidad * 2;
        const nuevosElementos = new Array(nuevaCapacidad);
        
        for (let i = 0; i < this._size; i++) {
            nuevosElementos[i] = this.elementos[(this.frente + i) % this.capacidad];
        }
        
        this.elementos = nuevosElementos;
        this.frente = 0;
        this.final = this._size;
        this.capacidad = nuevaCapacidad;
    }

    toArray(): T[] {
        const resultado: T[] = [];
        for (let i = 0; i < this._size; i++) {
            const elemento = this.elementos[(this.frente + i) % this.capacidad];
            if (elemento !== undefined) {
                resultado.push(elemento);
            }
        }
        return resultado;
    }
}

// ============================================
// EJERCICIO 4: VERIFICACIÓN DE PARÉNTESIS
// ============================================

/**
 * Verifica si una cadena de paréntesis está balanceada
 */
function verificarParentesisBalanceados(cadena: string): boolean {
    // Validación de entrada
    if (typeof cadena !== 'string') {
        throw new Error("El parámetro debe ser una cadena");
    }

    const pila = new Pila<string>();
    
    for (const caracter of cadena) {
        if (caracter === '(') {
            pila.push(caracter);
        } else if (caracter === ')') {
            if (pila.isEmpty()) return false;
            pila.pop();
        }
    }
    
    return pila.isEmpty();
}

/**
 * Verifica paréntesis balanceados con múltiples tipos
 */
function verificarParentesisMultiples(cadena: string): boolean {
    // Validación de entrada
    if (typeof cadena !== 'string') {
        throw new Error("El parámetro debe ser una cadena");
    }

    const pila = new Pila<string>();
    const pares: Record<string, string> = {
        ')': '(',
        ']': '[',
        '}': '{'
    };
    
    for (const caracter of cadena) {
        if ('([{'.includes(caracter)) {
            pila.push(caracter);
        } else if (')]}'.includes(caracter)) {
            if (pila.isEmpty() || pila.pop() !== pares[caracter]) {
                return false;
            }
        }
    }
    
    return pila.isEmpty();
}

// ============================================
// EJERCICIO 5: INVERSIÓN DE COLA
// ============================================

/**
 * Invierte una cola creando una nueva instancia
 */
function invertirColaNueva<T>(cola: IQueue<T>): IQueue<T> {
    // Validación de entrada
    if (!cola || typeof cola.enqueue !== 'function') {
        throw new Error("El parámetro debe ser una cola válida");
    }

    const pila = new Pila<T>();
    const nuevaCola = new Cola<T>();
    
    while (!cola.isEmpty()) {
        const elemento = cola.dequeue();
        if (elemento !== undefined) {
            pila.push(elemento);
        }
    }
    
    while (!pila.isEmpty()) {
        const elemento = pila.pop();
        if (elemento !== undefined) {
            nuevaCola.enqueue(elemento);
        }
    }
    
    return nuevaCola;
}

// ============================================
// EJERCICIO 6: COLA DE PRIORIDAD
// ============================================

interface ElementoPrioridad<T> {
    item: T;
    prioridad: number;
}

/**
 * Cola de Prioridad usando Heap para O(log n) enqueue/dequeue
 */
class ColaPrioridad<T> {
    private elementos: ElementoPrioridad<T>[] = [];

    enqueue(item: T, prioridad: number): void {
        // Validación de entrada
        if (typeof prioridad !== 'number') {
            throw new Error("La prioridad debe ser un número");
        }

        this.elementos.push({ item, prioridad });
        this.heapifyUp();
    }

    dequeue(): T | undefined {
        if (this.isEmpty()) return undefined;

        const elemento = this.elementos[0];
        const ultimo = this.elementos.pop()!;
        
        if (this.elementos.length > 0) {
            this.elementos[0] = ultimo;
            this.heapifyDown();
        }

        return elemento.item;
    }

    front(): T | undefined {
        return this.isEmpty() ? undefined : this.elementos[0].item;
    }

    isEmpty(): boolean {
        return this.elementos.length === 0;
    }

    size(): number {
        return this.elementos.length;
    }

    private heapifyUp(): void {
        let indice = this.elementos.length - 1;
        
        while (indice > 0) {
            const padre = Math.floor((indice - 1) / 2);
            
            if (this.elementos[padre].prioridad <= this.elementos[indice].prioridad) {
                break;
            }
            
            [this.elementos[padre], this.elementos[indice]] = 
            [this.elementos[indice], this.elementos[padre]];
            
            indice = padre;
        }
    }

    private heapifyDown(): void {
        let indice = 0;
        
        while (true) {
            let menor = indice;
            const izquierdo = 2 * indice + 1;
            const derecho = 2 * indice + 2;
            
            if (izquierdo < this.elementos.length && 
                this.elementos[izquierdo].prioridad < this.elementos[menor].prioridad) {
                menor = izquierdo;
            }
            
            if (derecho < this.elementos.length && 
                this.elementos[derecho].prioridad < this.elementos[menor].prioridad) {
                menor = derecho;
            }
            
            if (menor === indice) break;
            
            [this.elementos[indice], this.elementos[menor]] = 
            [this.elementos[menor], this.elementos[indice]];
            
            indice = menor;
        }
    }
}

// ============================================
// FUNCIONES DE PRUEBA MEJORADAS
// ============================================

function ejecutarTodasLasPruebas(): void {
    console.log("🚀 PRUEBAS DE ESTRUCTURAS DE DATOS MEJORADAS\n");
    
    probarPila();
    probarCola();
    probarColaCircular();
    probarParentesis();
    probarColaPrioridad();
    probarInversionCola();
    
    console.log("\n✅ TODAS LAS PRUEBAS COMPLETADAS");
}

function probarPila(): void {
    console.log("=== PRUEBAS DE PILA MEJORADA ===");
    const pila = new Pila<number>();
    
    console.log(`Pila vacía: ${pila.isEmpty()}`); // true
    
    pila.push(1);
    pila.push(2);
    pila.push(3);
    
    console.log(`Tamaño: ${pila.size()}`); // 3
    console.log(`Tope: ${pila.peek()}`); // 3
    console.log(`Pop: ${pila.pop()}`); // 3
    console.log(`Tamaño después: ${pila.size()}`); // 2
    console.log(`Elementos: ${pila.toArray()}`); // [1, 2]
}

function probarCola(): void {
    console.log("\n=== PRUEBAS DE COLA MEJORADA ===");
    const cola = new Cola<string>();
    
    cola.enqueue("primero");
    cola.enqueue("segundo");
    cola.enqueue("tercero");
    
    console.log(`Tamaño: ${cola.size()}`); // 3
    console.log(`Frente: ${cola.front()}`); // "primero"
    console.log(`Dequeue: ${cola.dequeue()}`); // "primero"
    console.log(`Elementos: ${cola.toArray()}`); // ["segundo", "tercero"]
}

function probarColaCircular(): void {
    console.log("\n=== PRUEBAS DE COLA CIRCULAR ===");
    const colaCircular = new ColaCircular<number>(3);
    
    colaCircular.enqueue(1);
    colaCircular.enqueue(2);
    colaCircular.enqueue(3);
    
    console.log(`Dequeue: ${colaCircular.dequeue()}`); // 1
    console.log(`Dequeue: ${colaCircular.dequeue()}`); // 2
    
    colaCircular.enqueue(4);
    colaCircular.enqueue(5);
    
    console.log(`Elementos: ${colaCircular.toArray()}`); // [3, 4, 5]
}

function probarParentesis(): void {
    console.log("\n=== PRUEBAS DE PARÉNTESIS ===");
    
    const casos = ["()", "()()", "(())", "(()", ")(", "((()))", "(()))", ""];
    
    casos.forEach(caso => {
        const resultado = verificarParentesisBalanceados(caso);
        console.log(`"${caso}" -> ${resultado}`);
    });
    
    console.log("\n=== PRUEBAS DE PARÉNTESIS MÚLTIPLES ===");
    const casosMultiples = ["()[]{}", "([{}])", "([)]", "{[]}", "((("];
    
    casosMultiples.forEach(caso => {
        const resultado = verificarParentesisMultiples(caso);
        console.log(`"${caso}" -> ${resultado}`);
    });
}

function probarColaPrioridad(): void {
    console.log("\n=== PRUEBAS DE COLA DE PRIORIDAD ===");
    const colaPrioridad = new ColaPrioridad<string>();
    
    colaPrioridad.enqueue("tarea baja", 3);
    colaPrioridad.enqueue("tarea alta", 1);
    colaPrioridad.enqueue("tarea media", 2);
    colaPrioridad.enqueue("tarea crítica", 0);
    
    console.log(`Primera: ${colaPrioridad.front()}`); // "tarea crítica"
    console.log(`Dequeue: ${colaPrioridad.dequeue()}`); // "tarea crítica"
    console.log(`Siguiente: ${colaPrioridad.front()}`); // "tarea alta"
}

function probarInversionCola(): void {
    console.log("\n=== PRUEBAS DE INVERSIÓN DE COLA ===");
    const cola = new Cola<number>();
    
    cola.enqueue(1);
    cola.enqueue(2);
    cola.enqueue(3);
    cola.enqueue(4);
    
    console.log(`Original: ${cola.toArray()}`); // [1, 2, 3, 4]
    
    const colaInvertida = invertirColaNueva(cola);
    console.log(`Invertida: ${(colaInvertida as Cola<number>).toArray()}`); // [4, 3, 2, 1]
}

// ============================================
// FUNCIONES DE PRUEBA DE CASOS EDGE
// ============================================

function probarCasosEdge(): void {
    console.log("\n=== PRUEBAS DE CASOS EDGE ===");
    
    try {
        // Prueba con pila vacía
        const pilaVacia = new Pila<number>();
        console.log(`Pila vacía - pop: ${pilaVacia.pop()}`); // undefined
        console.log(`Pila vacía - peek: ${pilaVacia.peek()}`); // undefined
        
        // Prueba con cola vacía
        const colaVacia = new Cola<string>();
        console.log(`Cola vacía - dequeue: ${colaVacia.dequeue()}`); // undefined
        console.log(`Cola vacía - front: ${colaVacia.front()}`); // undefined
        
        // Prueba con paréntesis inválidos
        console.log(`Paréntesis inválido: ${verificarParentesisBalanceados(")(")}`); // false
        
    } catch (error) {
        console.error(`Error en casos edge: ${error}`);
    }
}

// Exportar todas las clases y funciones mejoradas
export {
    Pila,
    Cola,
    ColaCircular,
    ColaPrioridad,
    verificarParentesisBalanceados,
    verificarParentesisMultiples,
    invertirColaNueva,
    ejecutarTodasLasPruebas,
    probarPila,
    probarCola,
    probarColaCircular,
    probarParentesis,
    probarColaPrioridad,
    probarInversionCola,
    probarCasosEdge
};

export type {
    IDataStructure,
    IStack,
    IQueue,
    ElementoPrioridad
}; 