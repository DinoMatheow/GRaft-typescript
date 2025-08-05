// ============================================
// EJERCICIOS BÁSICOS DE ARRAYS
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
    console.log("=== PRUEBAS DE EJERCICIOS DE ARRAYS ===");
    
    // Prueba 1: Encontrar máximo
    
    const numeros1 = [3, 7, 2, 9, 1, 5];
    console.log(`Array: [${numeros1}]`);
    console.log(`Máximo: ${encontrarMaximo(numeros1)}`); // Debería ser 9
    
    // Prueba 2: Invertir array
    const arrayOriginal = [1, 2, 3, 4, 5];
    console.log(`\nArray original: [${arrayOriginal}]`);
    console.log(`Array invertido: [${invertirArray(arrayOriginal)}]`); // Debería ser [5, 4, 3, 2, 1]
    
    // Prueba 3: Eliminar duplicados
    const arrayConDuplicados = [1, 2, 2, 3, 4, 4, 5, 5];
    console.log(`\nArray con duplicados: [${arrayConDuplicados}]`);
    console.log(`Sin duplicados: [${eliminarDuplicados(arrayConDuplicados)}]`); // Debería ser [1, 2, 3, 4, 5]
    
    // Prueba 4: Contar ocurrencias
    const arrayParaContar = ['a', 'b', 'a', 'c', 'b', 'a'];
    console.log(`\nArray para contar: [${arrayParaContar}]`);
    const ocurrencias = contarOcurrencias(arrayParaContar);
    console.log('Ocurrencias:', Object.fromEntries(ocurrencias)); // Debería ser {a: 3, b: 2, c: 1}
    
    // Prueba 5: Encontrar únicos
    const arrayParaUnicos = [1, 2, 2, 3, 4, 4, 5, 6, 6];
    console.log(`\nArray para únicos: [${arrayParaUnicos}]`);
    console.log(`Elementos únicos: [${encontrarUnicos(arrayParaUnicos)}]`); // Debería ser [1, 3, 5]
}

// Exportar para uso en otros archivos
export {
    encontrarMaximo,
    invertirArray,
    eliminarDuplicados,
    contarOcurrencias,
    encontrarUnicos,
    probarEjerciciosArrays
}; 