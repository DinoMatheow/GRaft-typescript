// ============================================
// EJERCICIOS DE ALGORITMOS DE ORDENAMIENTO
// ============================================

// Ejercicio 1: Bubble Sort
// Implementa el algoritmo de ordenamiento burbuja
function bubbleSort<T>(array: T[]): T[] {
    // TODO: Implementa el algoritmo bubble sort
    // Compara elementos adyacentes y los intercambia si están en el orden incorrecto
    return [];
}

// Ejercicio 2: Selection Sort
// Implementa el algoritmo de ordenamiento por selección
function selectionSort<T>(array: T[]): T[] {
    // TODO: Implementa el algoritmo selection sort
    // Encuentra el elemento mínimo y lo coloca al inicio
    return [];
}

// Ejercicio 3: Insertion Sort
// Implementa el algoritmo de ordenamiento por inserción
function insertionSort<T>(array: T[]): T[] {
    // TODO: Implementa el algoritmo insertion sort
    // Construye el array ordenado uno por uno
    return [];
}

// Ejercicio 4: Merge Sort
// Implementa el algoritmo de ordenamiento por mezcla
function mergeSort<T>(array: T[]): T[] {
    // TODO: Implementa el algoritmo merge sort
    // Divide el array en mitades, ordena cada mitad y las combina
    return [];
}

// Función auxiliar para merge sort
function merge<T>(izquierda: T[], derecha: T[]): T[] {
    // TODO: Implementa la función de mezcla para merge sort
    return [];
}

// Ejercicio 5: Quick Sort
// Implementa el algoritmo de ordenamiento rápido
function quickSort<T>(array: T[]): T[] {
    // TODO: Implementa el algoritmo quick sort
    // Usa un pivote para dividir el array en subarrays
    return [];
}

// Función auxiliar para quick sort
function partition<T>(array: T[], inicio: number, fin: number): number {
    // TODO: Implementa la función de partición para quick sort
    return 0;
}

// Ejercicio 6: Counting Sort
// Implementa el algoritmo de ordenamiento por conteo (para números)
function countingSort(array: number[]): number[] {
    // TODO: Implementa el algoritmo counting sort
    // Eficiente para arrays con números en un rango conocido
    return [];
}

// Ejercicio 7: Verificar si un array está ordenado
// Implementa una función que verifique si un array está ordenado
function estaOrdenado<T>(array: T[]): boolean {
    // TODO: Implementa la lógica aquí
    return false;
}

// Ejercicio 8: Encontrar el k-ésimo elemento más pequeño
// Implementa una función que encuentre el k-ésimo elemento más pequeño
function kEsimoElemento<T>(array: T[], k: number): T | undefined {
    // TODO: Implementa la lógica aquí
    // Puedes usar quick select o ordenar el array
    return undefined;
}

// ============================================
// FUNCIONES DE PRUEBA
// ============================================

function probarBubbleSort() {
    console.log("=== PRUEBAS DE BUBBLE SORT ===");
    const array = [64, 34, 25, 12, 22, 11, 90];
    console.log(`Array original: [${array}]`);
    
    const ordenado = bubbleSort([...array]);
    console.log(`Array ordenado: [${ordenado}]`);
    console.log(`¿Está ordenado?: ${estaOrdenado(ordenado)}`);
}

function probarSelectionSort() {
    console.log("\n=== PRUEBAS DE SELECTION SORT ===");
    const array = [64, 34, 25, 12, 22, 11, 90];
    console.log(`Array original: [${array}]`);
    
    const ordenado = selectionSort([...array]);
    console.log(`Array ordenado: [${ordenado}]`);
    console.log(`¿Está ordenado?: ${estaOrdenado(ordenado)}`);
}

function probarInsertionSort() {
    console.log("\n=== PRUEBAS DE INSERTION SORT ===");
    const array = [64, 34, 25, 12, 22, 11, 90];
    console.log(`Array original: [${array}]`);
    
    const ordenado = insertionSort([...array]);
    console.log(`Array ordenado: [${ordenado}]`);
    console.log(`¿Está ordenado?: ${estaOrdenado(ordenado)}`);
}

function probarMergeSort() {
    console.log("\n=== PRUEBAS DE MERGE SORT ===");
    const array = [64, 34, 25, 12, 22, 11, 90];
    console.log(`Array original: [${array}]`);
    
    const ordenado = mergeSort([...array]);
    console.log(`Array ordenado: [${ordenado}]`);
    console.log(`¿Está ordenado?: ${estaOrdenado(ordenado)}`);
}

function probarQuickSort() {
    console.log("\n=== PRUEBAS DE QUICK SORT ===");
    const array = [64, 34, 25, 12, 22, 11, 90];
    console.log(`Array original: [${array}]`);
    
    const ordenado = quickSort([...array]);
    console.log(`Array ordenado: [${ordenado}]`);
    console.log(`¿Está ordenado?: ${estaOrdenado(ordenado)}`);
}

function probarCountingSort() {
    console.log("\n=== PRUEBAS DE COUNTING SORT ===");
    const array = [4, 2, 1, 4, 1, 3, 2, 4];
    console.log(`Array original: [${array}]`);
    
    const ordenado = countingSort([...array]);
    console.log(`Array ordenado: [${ordenado}]`);
    console.log(`¿Está ordenado?: ${estaOrdenado(ordenado)}`);
}

function probarKesimoElemento() {
    console.log("\n=== PRUEBAS DE K-ÉSIMO ELEMENTO ===");
    const array = [7, 10, 4, 3, 20, 15];
    console.log(`Array: [${array}]`);
    
    const k1 = kEsimoElemento([...array], 1);
    const k3 = kEsimoElemento([...array], 3);
    const k6 = kEsimoElemento([...array], 6);
    
    console.log(`1er elemento más pequeño: ${k1}`); // Debería ser 3
    console.log(`3er elemento más pequeño: ${k3}`); // Debería ser 7
    console.log(`6to elemento más pequeño: ${k6}`); // Debería ser 20
}

function compararAlgoritmos() {
    console.log("\n=== COMPARACIÓN DE ALGORITMOS ===");
    const array = [64, 34, 25, 12, 22, 11, 90, 45, 78, 23, 56, 89, 12, 34, 67];
    
    console.log(`Array original: [${array}]`);
    
    const bubbleResult = bubbleSort([...array]);
    const selectionResult = selectionSort([...array]);
    const insertionResult = insertionSort([...array]);
    const mergeResult = mergeSort([...array]);
    const quickResult = quickSort([...array]);
    
    console.log(`Bubble Sort: [${bubbleResult}]`);
    console.log(`Selection Sort: [${selectionResult}]`);
    console.log(`Insertion Sort: [${insertionResult}]`);
    console.log(`Merge Sort: [${mergeResult}]`);
    console.log(`Quick Sort: [${quickResult}]`);
    
    // Verificar que todos dan el mismo resultado
    const todosIguales = bubbleResult.every((val, i) => 
        val === selectionResult[i] && 
        val === insertionResult[i] && 
        val === mergeResult[i] && 
        val === quickResult[i]
    );
    
    console.log(`¿Todos los algoritmos dan el mismo resultado?: ${todosIguales}`);
}

// Exportar para uso en otros archivos
export {
    bubbleSort,
    selectionSort,
    insertionSort,
    mergeSort,
    quickSort,
    countingSort,
    estaOrdenado,
    kEsimoElemento,
    probarBubbleSort,
    probarSelectionSort,
    probarInsertionSort,
    probarMergeSort,
    probarQuickSort,
    probarCountingSort,
    probarKesimoElemento,
    compararAlgoritmos
}; 