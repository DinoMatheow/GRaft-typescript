// ============================================
// EJERCICIOS DE PROGRAMACIÓN DINÁMICA
// ============================================

// Ejercicio 1: Fibonacci con Programación Dinámica
// Implementa el cálculo de Fibonacci usando memoización
function fibonacciMemo(n: number, memo: Map<number, number> = new Map()): number {
    // TODO: Implementa Fibonacci con memoización
    // Evita recalcular valores ya computados
    return 0;
}

// Ejercicio 2: Fibonacci con Tabulación
// Implementa el cálculo de Fibonacci usando tabulación
function fibonacciTab(n: number): number {
    // TODO: Implementa Fibonacci con tabulación
    // Construye la solución de abajo hacia arriba
    return 0;
}

// Ejercicio 3: Problema de la Mochila (Knapsack)
// Implementa el algoritmo de la mochila usando programación dinámica
function mochila(
    pesos: number[], 
    valores: number[], 
    capacidad: number
): {valorMaximo: number, elementos: number[]} {
    // TODO: Implementa el problema de la mochila
    // Encuentra la combinación de elementos que maximiza el valor
    return { valorMaximo: 0, elementos: [] };
}

// Ejercicio 4: Subsecuencia Común Más Larga (LCS)
// Implementa el algoritmo de subsecuencia común más larga
function subsecuenciaComunMasLarga(str1: string, str2: string): string {
    // TODO: Implementa LCS
    // Encuentra la subsecuencia común más larga entre dos strings
    return "";
}

// Ejercicio 5: Distancia de Levenshtein
// Implementa el algoritmo de distancia de edición
function distanciaLevenshtein(str1: string, str2: string): number {
    // TODO: Implementa la distancia de Levenshtein
    // Calcula el número mínimo de operaciones para convertir str1 en str2
    return 0;
}

// Ejercicio 6: Problema del Cambio de Monedas
// Implementa el algoritmo de cambio de monedas
function cambioMonedas(monedas: number[], cantidad: number): number {
    // TODO: Implementa el problema del cambio de monedas
    // Encuentra el número mínimo de monedas para hacer la cantidad
    return 0;
}

// Ejercicio 7: Subsecuencia Creciente Más Larga (LIS)
// Implementa el algoritmo de subsecuencia creciente más larga
function subsecuenciaCrecienteMasLarga(array: number[]): number {
    // TODO: Implementa LIS
    // Encuentra la longitud de la subsecuencia creciente más larga
    return 0;
}

// Ejercicio 8: Problema del Viajante (TSP) - Versión Simplificada
// Implementa una versión simplificada del problema del viajante
function viajanteSimplificado(distancias: number[][]): number {
    // TODO: Implementa TSP simplificado
    // Encuentra el costo mínimo para visitar todas las ciudades
    return 0;
}

// Ejercicio 9: Partición de Conjunto
// Implementa el algoritmo de partición de conjunto
function particionConjunto(array: number[]): boolean {
    // TODO: Implementa la partición de conjunto
    // Verifica si se puede dividir el array en dos subconjuntos con igual suma
    return false;
}

// Ejercicio 10: Problema de la Cadena de Matrices
// Implementa el algoritmo de multiplicación de cadena de matrices
function multiplicacionCadenaMatrices(dimensiones: number[]): number {
    // TODO: Implementa la multiplicación de cadena de matrices
    // Encuentra el orden óptimo para multiplicar matrices
    return 0;
}

// ============================================
// FUNCIONES DE PRUEBA
// ============================================

function probarFibonacci() {
    console.log("=== PRUEBAS DE FIBONACCI ===");
    
    const n = 10;
    console.log(`Fibonacci(${n}) con memoización: ${fibonacciMemo(n)}`);
    console.log(`Fibonacci(${n}) con tabulación: ${fibonacciTab(n)}`);
    
    // Verificar que ambos métodos dan el mismo resultado
    const memoResult = fibonacciMemo(n);
    const tabResult = fibonacciTab(n);
    console.log(`¿Resultados iguales?: ${memoResult === tabResult}`);
}

function probarMochila() {
    console.log("\n=== PRUEBAS DE MOCHILA ===");
    const pesos = [2, 3, 4, 5];
    const valores = [3, 4, 5, 6];
    const capacidad = 10;
    
    const resultado = mochila(pesos, valores, capacidad);
    console.log(`Pesos: [${pesos}]`);
    console.log(`Valores: [${valores}]`);
    console.log(`Capacidad: ${capacidad}`);
    console.log(`Valor máximo: ${resultado.valorMaximo}`);
    console.log(`Elementos seleccionados: [${resultado.elementos}]`);
}

function probarLCS() {
    console.log("\n=== PRUEBAS DE SUBSECUENCIA COMÚN MÁS LARGA ===");
    const str1 = "ABCDGH";
    const str2 = "AEDFHR";
    
    const lcs = subsecuenciaComunMasLarga(str1, str2);
    console.log(`String 1: "${str1}"`);
    console.log(`String 2: "${str2}"`);
    console.log(`LCS: "${lcs}"`);
    console.log(`Longitud LCS: ${lcs.length}`);
}

function probarLevenshtein() {
    console.log("\n=== PRUEBAS DE DISTANCIA DE LEVENSHTEIN ===");
    const str1 = "kitten";
    const str2 = "sitting";
    
    const distancia = distanciaLevenshtein(str1, str2);
    console.log(`String 1: "${str1}"`);
    console.log(`String 2: "${str2}"`);
    console.log(`Distancia de Levenshtein: ${distancia}`);
}

function probarCambioMonedas() {
    console.log("\n=== PRUEBAS DE CAMBIO DE MONEDAS ===");
    const monedas = [1, 2, 5];
    const cantidad = 11;
    
    const numMonedas = cambioMonedas(monedas, cantidad);
    console.log(`Monedas disponibles: [${monedas}]`);
    console.log(`Cantidad a cambiar: ${cantidad}`);
    console.log(`Número mínimo de monedas: ${numMonedas}`);
}

function probarLIS() {
    console.log("\n=== PRUEBAS DE SUBSECUENCIA CRECIENTE MÁS LARGA ===");
    const array = [10, 22, 9, 33, 21, 50, 41, 60, 80];
    
    const lis = subsecuenciaCrecienteMasLarga(array);
    console.log(`Array: [${array}]`);
    console.log(`Longitud de LIS: ${lis}`);
}

function probarParticionConjunto() {
    console.log("\n=== PRUEBAS DE PARTICION DE CONJUNTO ===");
    const array1 = [1, 5, 11, 5];
    const array2 = [1, 2, 3, 5];
    
    console.log(`Array 1: [${array1}]`);
    console.log(`¿Se puede particionar?: ${particionConjunto(array1)}`);
    
    console.log(`Array 2: [${array2}]`);
    console.log(`¿Se puede particionar?: ${particionConjunto(array2)}`);
}

function probarMultiplicacionMatrices() {
    console.log("\n=== PRUEBAS DE MULTIPLICACION DE CADENA DE MATRICES ===");
    const dimensiones = [10, 30, 5, 60];
    
    const costoMinimo = multiplicacionCadenaMatrices(dimensiones);
    console.log(`Dimensiones de matrices: [${dimensiones}]`);
    console.log(`Costo mínimo de multiplicación: ${costoMinimo}`);
}

function compararRendimiento() {
    console.log("\n=== COMPARACIÓN DE RENDIMIENTO ===");
    const n = 40;
    
    console.log(`Calculando Fibonacci(${n})...`);
    
    const inicioMemo = performance.now();
    const resultadoMemo = fibonacciMemo(n);
    const finMemo = performance.now();
    
    const inicioTab = performance.now();
    const resultadoTab = fibonacciTab(n);
    const finTab = performance.now();
    
    console.log(`Fibonacci con memoización: ${resultadoMemo} (${(finMemo - inicioMemo).toFixed(2)}ms)`);
    console.log(`Fibonacci con tabulación: ${resultadoTab} (${(finTab - inicioTab).toFixed(2)}ms)`);
    console.log(`¿Resultados iguales?: ${resultadoMemo === resultadoTab}`);
}

// Exportar para uso en otros archivos
export {
    fibonacciMemo,
    fibonacciTab,
    mochila,
    subsecuenciaComunMasLarga,
    distanciaLevenshtein,
    cambioMonedas,
    subsecuenciaCrecienteMasLarga,
    viajanteSimplificado,
    particionConjunto,
    multiplicacionCadenaMatrices,
    probarFibonacci,
    probarMochila,
    probarLCS,
    probarLevenshtein,
    probarCambioMonedas,
    probarLIS,
    probarParticionConjunto,
    probarMultiplicacionMatrices,
    compararRendimiento
}; 