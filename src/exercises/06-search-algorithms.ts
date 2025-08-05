// ============================================
// EJERCICIOS DE ALGORITMOS DE BÚSQUEDA
// ============================================

// Ejercicio 1: Búsqueda Lineal
// Implementa el algoritmo de búsqueda lineal
function busquedaLineal<T>(array: T[], elemento: T): number {
    // TODO: Implementa la búsqueda lineal
    // Retorna el índice del elemento o -1 si no se encuentra
    return -1;
}

// Ejercicio 2: Búsqueda Binaria (Iterativa)
// Implementa el algoritmo de búsqueda binaria iterativa
function busquedaBinariaIterativa(array: number[], elemento: number): number {
    // TODO: Implementa la búsqueda binaria iterativa
    // Asume que el array está ordenado
    return -1;
}

// Ejercicio 3: Búsqueda Binaria (Recursiva)
// Implementa el algoritmo de búsqueda binaria recursiva
function busquedaBinariaRecursiva(array: number[], elemento: number): number {
    // TODO: Implementa la búsqueda binaria recursiva
    // Asume que el array está ordenado
    return -1;
}

// Función auxiliar para búsqueda binaria recursiva
function busquedaBinariaRecursivaAuxiliar(
    array: number[], 
    elemento: number, 
    inicio: number, 
    fin: number
): number {
    // TODO: Implementa la función auxiliar recursiva
    return -1;
}

// Ejercicio 4: Búsqueda por Interpolación
// Implementa el algoritmo de búsqueda por interpolación
function busquedaInterpolacion(array: number[], elemento: number): number {
    // TODO: Implementa la búsqueda por interpolación
    // Mejor que búsqueda binaria para arrays uniformemente distribuidos
    return -1;
}

// Ejercicio 5: Búsqueda Exponencial
// Implementa el algoritmo de búsqueda exponencial
function busquedaExponencial(array: number[], elemento: number): number {
    // TODO: Implementa la búsqueda exponencial
    // Útil para arrays muy grandes donde el elemento está cerca del inicio
    return -1;
}

// Ejercicio 6: Búsqueda de Fibonacci
// Implementa el algoritmo de búsqueda de Fibonacci
function busquedaFibonacci(array: number[], elemento: number): number {
    // TODO: Implementa la búsqueda de Fibonacci
    // Usa números de Fibonacci para dividir el array
    return -1;
}

// Ejercicio 7: Búsqueda en Array Rotado
// Implementa una función que busque en un array ordenado que ha sido rotado
function busquedaEnArrayRotado(array: number[], elemento: number): number {
    // TODO: Implementa la búsqueda en array rotado
    // Ejemplo: [4, 5, 6, 7, 0, 1, 2] es un array rotado
    return -1;
}

// Ejercicio 8: Búsqueda de Pico en Array
// Implementa una función que encuentre un pico en un array
function encontrarPico(array: number[]): number {
    // TODO: Implementa la búsqueda de pico
    // Un pico es un elemento mayor que sus vecinos
    return -1;
}

// Ejercicio 9: Búsqueda de Elemento Faltante
// Implementa una función que encuentre el elemento faltante en una secuencia
function encontrarElementoFaltante(array: number[]): number {
    // TODO: Implementa la búsqueda del elemento faltante
    // Asume que la secuencia es 0, 1, 2, ..., n
    return -1;
}

// Ejercicio 10: Búsqueda de Duplicados
// Implementa una función que encuentre duplicados en un array
function encontrarDuplicados(array: number[]): number[] {
    // TODO: Implementa la búsqueda de duplicados
    // Retorna un array con los elementos duplicados
    return [];
}

// ============================================
// FUNCIONES DE PRUEBA
// ============================================

function probarBusquedaLineal() {
    console.log("=== PRUEBAS DE BÚSQUEDA LINEAL ===");
    const array = [10, 20, 30, 40, 50, 60, 70];
    
    console.log(`Array: [${array}]`);
    console.log(`Buscando 30: ${busquedaLineal(array, 30)}`); // Debería ser 2
    console.log(`Buscando 80: ${busquedaLineal(array, 80)}`); // Debería ser -1
    console.log(`Buscando 10: ${busquedaLineal(array, 10)}`); // Debería ser 0
}

function probarBusquedaBinaria() {
    console.log("\n=== PRUEBAS DE BÚSQUEDA BINARIA ===");
    const array = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
    
    console.log(`Array ordenado: [${array}]`);
    
    // Pruebas iterativa
    console.log(`Búsqueda binaria iterativa - 50: ${busquedaBinariaIterativa(array, 50)}`); // 4
    console.log(`Búsqueda binaria iterativa - 25: ${busquedaBinariaIterativa(array, 25)}`); // -1
    
    // Pruebas recursiva
    console.log(`Búsqueda binaria recursiva - 70: ${busquedaBinariaRecursiva(array, 70)}`); // 6
    console.log(`Búsqueda binaria recursiva - 15: ${busquedaBinariaRecursiva(array, 15)}`); // -1
}

function probarBusquedaInterpolacion() {
    console.log("\n=== PRUEBAS DE BÚSQUEDA POR INTERPOLACIÓN ===");
    const array = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
    
    console.log(`Array: [${array}]`);
    console.log(`Búsqueda por interpolación - 40: ${busquedaInterpolacion(array, 40)}`); // 3
    console.log(`Búsqueda por interpolación - 95: ${busquedaInterpolacion(array, 95)}`); // -1
}

function probarBusquedaExponencial() {
    console.log("\n=== PRUEBAS DE BÚSQUEDA EXPONENCIAL ===");
    const array = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
    
    console.log(`Array: [${array}]`);
    console.log(`Búsqueda exponencial - 60: ${busquedaExponencial(array, 60)}`); // 5
    console.log(`Búsqueda exponencial - 25: ${busquedaExponencial(array, 25)}`); // -1
}

function probarBusquedaArrayRotado() {
    console.log("\n=== PRUEBAS DE BÚSQUEDA EN ARRAY ROTADO ===");
    const array = [4, 5, 6, 7, 0, 1, 2];
    
    console.log(`Array rotado: [${array}]`);
    console.log(`Buscando 0: ${busquedaEnArrayRotado(array, 0)}`); // 4
    console.log(`Buscando 3: ${busquedaEnArrayRotado(array, 3)}`); // -1
    console.log(`Buscando 6: ${busquedaEnArrayRotado(array, 6)}`); // 2
}

function probarEncontrarPico() {
    console.log("\n=== PRUEBAS DE BÚSQUEDA DE PICO ===");
    const array1 = [1, 3, 20, 4, 1, 0];
    const array2 = [1, 2, 3, 4, 5];
    const array3 = [5, 4, 3, 2, 1];
    
    console.log(`Array 1: [${array1}]`);
    console.log(`Pico encontrado: ${encontrarPico(array1)}`); // Debería ser 20
    
    console.log(`Array 2: [${array2}]`);
    console.log(`Pico encontrado: ${encontrarPico(array2)}`); // Debería ser 5
    
    console.log(`Array 3: [${array3}]`);
    console.log(`Pico encontrado: ${encontrarPico(array3)}`); // Debería ser 5
}

function probarElementoFaltante() {
    console.log("\n=== PRUEBAS DE ELEMENTO FALTANTE ===");
    const array1 = [0, 1, 2, 4, 5, 6]; // Falta 3
    const array2 = [0, 1, 2, 3, 4, 6]; // Falta 5
    const array3 = [1, 2, 3, 4, 5]; // Falta 0
    
    console.log(`Array 1: [${array1}]`);
    console.log(`Elemento faltante: ${encontrarElementoFaltante(array1)}`); // 3
    
    console.log(`Array 2: [${array2}]`);
    console.log(`Elemento faltante: ${encontrarElementoFaltante(array2)}`); // 5
    
    console.log(`Array 3: [${array3}]`);
    console.log(`Elemento faltante: ${encontrarElementoFaltante(array3)}`); // 0
}

function probarDuplicados() {
    console.log("\n=== PRUEBAS DE BÚSQUEDA DE DUPLICADOS ===");
    const array = [1, 2, 3, 4, 2, 5, 6, 3, 7, 8, 1];
    
    console.log(`Array: [${array}]`);
    const duplicados = encontrarDuplicados(array);
    console.log(`Elementos duplicados: [${duplicados}]`); // [1, 2, 3]
}

function compararAlgoritmosBusqueda() {
    console.log("\n=== COMPARACIÓN DE ALGORITMOS DE BÚSQUEDA ===");
    const array = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
    const elemento = 60;
    
    console.log(`Array ordenado: [${array}]`);
    console.log(`Buscando elemento: ${elemento}`);
    
    const lineal = busquedaLineal(array, elemento);
    const binariaIter = busquedaBinariaIterativa(array, elemento);
    const binariaRec = busquedaBinariaRecursiva(array, elemento);
    const interpolacion = busquedaInterpolacion(array, elemento);
    const exponencial = busquedaExponencial(array, elemento);
    
    console.log(`Búsqueda lineal: ${lineal}`);
    console.log(`Búsqueda binaria iterativa: ${binariaIter}`);
    console.log(`Búsqueda binaria recursiva: ${binariaRec}`);
    console.log(`Búsqueda por interpolación: ${interpolacion}`);
    console.log(`Búsqueda exponencial: ${exponencial}`);
    
    // Verificar que todos encuentran el mismo elemento
    const todosIguales = lineal === binariaIter && 
                         binariaIter === binariaRec && 
                         binariaRec === interpolacion && 
                         interpolacion === exponencial;
    
    console.log(`¿Todos los algoritmos encuentran el mismo elemento?: ${todosIguales}`);
}

// Exportar para uso en otros archivos
export {
    busquedaLineal,
    busquedaBinariaIterativa,
    busquedaBinariaRecursiva,
    busquedaInterpolacion,
    busquedaExponencial,
    busquedaFibonacci,
    busquedaEnArrayRotado,
    encontrarPico,
    encontrarElementoFaltante,
    encontrarDuplicados,
    probarBusquedaLineal,
    probarBusquedaBinaria,
    probarBusquedaInterpolacion,
    probarBusquedaExponencial,
    probarBusquedaArrayRotado,
    probarEncontrarPico,
    probarElementoFaltante,
    probarDuplicados,
    compararAlgoritmosBusqueda
}; 