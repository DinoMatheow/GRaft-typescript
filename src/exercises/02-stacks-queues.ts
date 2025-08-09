// ============================================
// EJERCICIOS DE PILAS Y COLAS
// ============================================

// Ejercicio 1: Implementar una Pila (Stack)
class Pila<T> {
    private elementos: T[] = [];

    // TODO: Implementa el método push
    push(elemento: T): void {
        // Agregar elemento al final de la pila 
            this.elementos.push(elemento);        
    }

    // TODO: Implementa el método pop
    pop(): T | undefined {
        // Remover y retornar el último elemento
        return this.elementos.pop()
        
    }

    // TODO: Implementa el método peek
    peek(): T | undefined {
        // Ver el último elemento sin removerlo
        return this.elementos[this.elementos.length - 1];
    }

    // TODO: Implementa el método isEmpty
    isEmpty(): boolean {
        // Verificar si la pila está vacía
        return this.elementos.length === 0;
    }

    // TODO: Implementa el método size
    size(): number {
        // Retornar el tamaño de la pila
        return this.elementos.length;
    }
}

// Ejercicio 2: Implementar una Cola (Queue)
class Cola<T> {
    private elementos: T[] = [];

    // TODO: Implementa el método enqueue
    enqueue(elemento: T): void {
        // Agregar elemento al final de la cola
        this.elementos.push(elemento);
    }

    // TODO: Implementa el método dequeue
    dequeue(): T | undefined {
        // Remover y retornar el primer elemento
        return this.elementos.shift();
    }

    // TODO: Implementa el método front
    front(): T | undefined {
        // Ver el primer elemento sin removerlo
        return this.elementos[0];
    }

    // TODO: Implementa el método isEmpty
    isEmpty(): boolean {
        // Verificar si la cola está vacía
        return this.elementos.length === 0;
    }

    // TODO: Implementa el método size
    size(): number {
        // Retornar el tamaño de la cola
        return this.elementos.length;
    }
}

// Ejercicio 3: Verificar paréntesis balanceados
// Implementa una función que verifique si una cadena de paréntesis está balanceada
function verificarParentesisBalanceados(cadena: string): boolean {
    // TODO: Implementa la lógica aquí
    // Usa una pila para verificar que los paréntesis estén balanceados
    let pila: string[] = [];
    for (let caracter of cadena){
        if( caracter === '('  ){
            pila.push(caracter)
        }
        else if ( caracter === ')') {
            if ( pila.length === 0) return false;
            pila.pop();
         } 
    }

    return pila.length === 0;
}

// Ejercicio 4: Invertir una cola usando una pila
// Implementa una función que invierta una cola usando una pila
function invertirCola<T>(cola: Cola<T>): Cola<T> {
    // TODO: Implementa la lógica aquí
    // Usa una pila auxiliar para invertir la cola
    const pila = new Pila<T>();
    while (!cola.isEmpty()){
        const elemento = cola.dequeue();
        if ( elemento !== undefined ) { 
            pila.push(elemento); }
    }
    while (!pila.isEmpty()) {
        const elemento = pila.pop();
        if (elemento !== undefined) {
            cola.enqueue(elemento);
        }
    }


    return cola;
}

// Ejercicio 5: Implementar una Cola de Prioridad simple
class ColaPrioridad<T> {
    private elementos: Array<{item: T, prioridad: number}> = [];

    // TODO: Implementa el método enqueue
    enqueue(item: T, prioridad: number): void {
        // Agregar elemento con su prioridad
        this.elementos.push({ item, prioridad });
        this.elementos.sort((a, b) => a.prioridad - b.prioridad);
    }

    // TODO: Implementa el método dequeue
    dequeue(): T | undefined {
        // Remover y retornar el elemento con mayor prioridad
        const elemento = this.elementos.shift(); // El de mayor prioridad ya está primero
        return elemento?.item;
        
    }

    // TODO: Implementa el método peek
    peek(): T | undefined {
        // Ver el elemento con mayor prioridad sin removerlo
        return this.elementos[0]?.item;
        
    }

    // TODO: Implementa el método isEmpty
    isEmpty(): boolean {
        // Verificar si la cola está vacía
        return this.elementos.length === 0;
    }
}

// ============================================
// FUNCIONES DE PRUEBA
// ============================================

function probarPila() {
    console.log("=== PRUEBAS DE PILA ===");
    const pila = new Pila<number>();
    
    pila.push(1);
    pila.push(2);
    pila.push(3);
    
    console.log(`Tamaño: ${pila.size()}`); // Debería ser 3
    console.log(`Tope: ${pila.peek()}`); // Debería ser 3
    console.log(`Pop: ${pila.pop()}`); // Debería ser 3
    console.log(`Tamaño después de pop: ${pila.size()}`); // Debería ser 2
}

function probarCola() {
    console.log("\n=== PRUEBAS DE COLA ===");
    const cola = new Cola<string>();
    
    cola.enqueue("primero");
    cola.enqueue("segundo");
    cola.enqueue("tercero");
    
    console.log(`Tamaño: ${cola.size()}`); // Debería ser 3
    console.log(`Frente: ${cola.front()}`); // Debería ser "primero"
    console.log(`Dequeue: ${cola.dequeue()}`); // Debería ser "primero"
    console.log(`Tamaño después de dequeue: ${cola.size()}`); // Debería ser 2
}

function probarParentesis() {
    console.log("\n=== PRUEBAS DE PARÉNTESIS BALANCEADOS ===");
    
    const casos = [
        "()",           // true
        "()()",         // true
        "(())",         // true
        "(()",          // false
        ")(",           // false
        "((()))",       // true
        "(()))",        // false
    ];
    
    casos.forEach(caso => {
        console.log(`"${caso}" -> ${verificarParentesisBalanceados(caso)}`);
    });
}

function probarColaPrioridad() {
    console.log("\n=== PRUEBAS DE COLA DE PRIORIDAD ===");
    const colaPrioridad = new ColaPrioridad<string>();
    
    colaPrioridad.enqueue("tarea baja", 3);
    colaPrioridad.enqueue("tarea alta", 1);
    colaPrioridad.enqueue("tarea media", 2);
    
    console.log(`Primera tarea: ${colaPrioridad.peek()}`); // Debería ser "tarea alta"
    console.log(`Dequeue: ${colaPrioridad.dequeue()}`); // Debería ser "tarea alta"
    console.log(`Siguiente: ${colaPrioridad.peek()}`); // Debería ser "tarea media"
}

// Exportar para uso en otros archivos
export {
    Pila,
    Cola,
    ColaPrioridad,
    verificarParentesisBalanceados,
    invertirCola,
    probarPila,
    probarCola,
    probarParentesis,
    probarColaPrioridad
}; 