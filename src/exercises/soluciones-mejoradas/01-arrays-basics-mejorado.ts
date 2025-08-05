// ============================================
// EJERCICIOS BÁSICOS DE ARRAYS - SOLUCIÓN MEJORADA
// ============================================

// Ejercicio 1: Encontrar el número máximo
// Implementa una función que encuentre el número máximo en un array
function encontrarMaximo(numeros: number[]): number {
    // Validación de entrada
    if (!Array.isArray(numeros)) {
        throw new Error("El parámetro debe ser un array");
    }
    
    if (numeros.length === 0) {
        throw new Error("El array no puede estar vacío");
    }

    // Usar Math.max con spread operator (más eficiente)
    return Math.max(...numeros);
}

// Ejercicio 2: Invertir un array
// Implementa una función que invierta el orden de los elementos de un array
function invertirArray<T>(array: T[]): T[] {
    // Validación de entrada
    if (!Array.isArray(array)) {
        throw new Error("El parámetro debe ser un array");
    }

    // Crear una copia para no mutar el array original
    return [...array].reverse();
}

// Ejercicio 3: Eliminar duplicados
// Implementa una función que elimine los elementos duplicados de un array
function eliminarDuplicados<T>(array: T[]): T[] {
    // Validación de entrada
    if (!Array.isArray(array)) {
        throw new Error("El parámetro debe ser un array");
    }

    // Usar Set para mejor rendimiento y simplicidad
    return [...new Set(array)];
}

// Ejercicio 4: Contar ocurrencias
// Implementa una función que cuente cuántas veces aparece cada elemento en un array
function contarOcurrencias<T>(array: T[]): Map<T, number> {
    // Validación de entrada
    if (!Array.isArray(array)) {
        throw new Error("El parámetro debe ser un array");
    }

    const contador = new Map<T, number>();
    
    for (const elemento of array) {
        contador.set(elemento, (contador.get(elemento) || 0) + 1);
    }
    
    return contador;
}

// Ejercicio 5: Encontrar elementos únicos
// Implementa una función que encuentre los elementos que aparecen solo una vez
function encontrarUnicos<T>(array: T[]): T[] {
    // Validación de entrada
    if (!Array.isArray(array)) {
        throw new Error("El parámetro debe ser un array");
    }

    const contador = contarOcurrencias(array);
    const elementosUnicos: T[] = [];
    
    for (const [elemento, cantidad] of contador) {
        if (cantidad === 1) {
            elementosUnicos.push(elemento);
        }
    }
    
    return elementosUnicos;
}

// ============================================
// FUNCIONES DE PRUEBA MEJORADAS
// ============================================

// Función para probar los ejercicios con casos edge
function probarEjerciciosArrays() {
    console.log("=== PRUEBAS DE EJERCICIOS DE ARRAYS (SOLUCIÓN MEJORADA) ===");
    
    try {
        // Prueba 1: Encontrar máximo
        console.log("\n--- Ejercicio 1: Encontrar máximo ---");
        const numeros1 = [3, 7, 2, 9, 1, 5];
        console.log(`Array: [${numeros1}]`);
        console.log(`Máximo: ${encontrarMaximo(numeros1)}`); // Debería ser 9
        
        // Prueba con números negativos
        const numerosNegativos = [-5, -2, -10, -1];
        console.log(`Array con negativos: [${numerosNegativos}]`);
        console.log(`Máximo: ${encontrarMaximo(numerosNegativos)}`); // Debería ser -1
        
        // Prueba 2: Invertir array
        console.log("\n--- Ejercicio 2: Invertir array ---");
        const arrayOriginal = [1, 2, 3, 4, 5];
        console.log(`Array original: [${arrayOriginal}]`);
        const arrayInvertido = invertirArray(arrayOriginal);
        console.log(`Array invertido: [${arrayInvertido}]`); // Debería ser [5, 4, 3, 2, 1]
        console.log(`Array original no modificado: [${arrayOriginal}]`); // Debería ser [1, 2, 3, 4, 5]
        
        // Prueba 3: Eliminar duplicados
        console.log("\n--- Ejercicio 3: Eliminar duplicados ---");
        const arrayConDuplicados = [1, 2, 2, 3, 4, 4, 5, 5];
        console.log(`Array con duplicados: [${arrayConDuplicados}]`);
        console.log(`Sin duplicados: [${eliminarDuplicados(arrayConDuplicados)}]`); // Debería ser [1, 2, 3, 4, 5]
        
        // Prueba con strings
        const stringsConDuplicados = ['a', 'b', 'a', 'c', 'b', 'a'];
        console.log(`Strings con duplicados: [${stringsConDuplicados}]`);
        console.log(`Sin duplicados: [${eliminarDuplicados(stringsConDuplicados)}]`);
        
        // Prueba 4: Contar ocurrencias
        console.log("\n--- Ejercicio 4: Contar ocurrencias ---");
        const arrayParaContar = ['a', 'b', 'a', 'c', 'b', 'a'];
        console.log(`Array para contar: [${arrayParaContar}]`);
        const ocurrencias = contarOcurrencias(arrayParaContar);
        console.log('Ocurrencias:', Object.fromEntries(ocurrencias)); // Debería ser {a: 3, b: 2, c: 1}
        
        // Prueba con números
        const numerosParaContar = [1, 2, 2, 3, 1, 4, 2];
        console.log(`Números para contar: [${numerosParaContar}]`);
        const ocurrenciasNumeros = contarOcurrencias(numerosParaContar);
        console.log('Ocurrencias:', Object.fromEntries(ocurrenciasNumeros));
        
        // Prueba 5: Encontrar únicos
        console.log("\n--- Ejercicio 5: Encontrar únicos ---");
        const arrayParaUnicos = [1, 2, 2, 3, 4, 4, 5, 6, 6];
        console.log(`Array para únicos: [${arrayParaUnicos}]`);
        console.log(`Elementos únicos: [${encontrarUnicos(arrayParaUnicos)}]`); // Debería ser [1, 3, 5]
        
        // Prueba con todos elementos únicos
        const todosUnicos = [1, 2, 3, 4, 5];
        console.log(`Array con todos únicos: [${todosUnicos}]`);
        console.log(`Elementos únicos: [${encontrarUnicos(todosUnicos)}]`); // Debería ser [1, 2, 3, 4, 5]
        
        // Prueba con todos duplicados
        const todosDuplicados = [1, 1, 2, 2, 3, 3];
        console.log(`Array con todos duplicados: [${todosDuplicados}]`);
        console.log(`Elementos únicos: [${encontrarUnicos(todosDuplicados)}]`); // Debería ser []
        
    } catch (error) {
        console.error("Error en las pruebas:", error);
    }
}

// Función para probar casos edge y errores
function probarCasosEdge() {
    console.log("\n=== PRUEBAS DE CASOS EDGE (SOLUCIÓN MEJORADA) ===");
    
    try {
        // Probar con array vacío
        console.log("\n--- Probando array vacío ---");
        encontrarMaximo([]);
    } catch (error: any) {
        console.log("✅ Error capturado correctamente:", error.message);
    }
    
    try {
        // Probar con parámetro inválido
        console.log("\n--- Probando parámetro inválido ---");
        encontrarMaximo(null as any);
    } catch (error: any) {
        console.log("✅ Error capturado correctamente:", error.message);
    }
    
    try {
        // Probar con array de un solo elemento
        console.log("\n--- Probando array de un elemento ---");
        console.log(`Máximo de [5]: ${encontrarMaximo([5])}`);
        console.log(`Invertir [5]: [${invertirArray([5])}]`);
        console.log(`Únicos de [5]: [${encontrarUnicos([5])}]`);
    } catch (error) {
        console.error("Error inesperado:", error);
    }
}

// Función para comparar rendimiento
function compararRendimiento() {
    console.log("\n=== COMPARACIÓN DE RENDIMIENTO ===");
    
    const arrayGrande = Array.from({length: 10000}, (_, i) => i % 100);
    
    console.log("Probando eliminarDuplicados con array de 10,000 elementos...");
    
    const inicio = performance.now();
    const resultado = eliminarDuplicados(arrayGrande);
    const fin = performance.now();
    
    console.log(`Tiempo de ejecución: ${(fin - inicio).toFixed(2)}ms`);
    console.log(`Elementos únicos encontrados: ${resultado.length}`);
}

// Exportar para uso en otros archivos
export {
    encontrarMaximo,
    invertirArray,
    eliminarDuplicados,
    contarOcurrencias,
    encontrarUnicos,
    probarEjerciciosArrays,
    probarCasosEdge,
    compararRendimiento
}; 