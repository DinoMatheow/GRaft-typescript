# 📚 Ejercicios de TypeScript - Estructuras de Datos y Algoritmos

Este proyecto contiene una colección completa de ejercicios prácticos para aprender y practicar estructuras de datos y algoritmos usando TypeScript.

## 🎯 Objetivo

Proporcionar ejercicios interactivos y progresivos para dominar:
- **Estructuras de Datos**: Arrays, Pilas, Colas, Listas Enlazadas, Árboles, Grafos
- **Algoritmos**: Ordenamiento, Búsqueda, Programación Dinámica
- **TypeScript**: Tipos, Interfaces, Genéricos, Decoradores

## 🚀 Características

- ✅ **8 Categorías** de ejercicios diferentes
- ✅ **80+ Ejercicios** con diferentes niveles de dificultad
- ✅ **Interfaz Web** interactiva y moderna
- ✅ **Funciones de Prueba** incluidas para verificar tu código
- ✅ **Comentarios Detallados** explicando cada ejercicio
- ✅ **Solución Progresiva** - desde básico hasta avanzado

## 📋 Categorías de Ejercicios

### 1. 📋 Arrays Básicos
- Encontrar el número máximo
- Invertir un array
- Eliminar duplicados
- Contar ocurrencias
- Encontrar elementos únicos

### 2. 📚 Pilas y Colas
- Implementar Pila (Stack)
- Implementar Cola (Queue)
- Verificar paréntesis balanceados
- Invertir una cola usando una pila
- Implementar Cola de Prioridad

### 3. 🔗 Listas Enlazadas
- Implementar Lista Enlazada Simple
- Invertir una lista enlazada
- Detectar ciclo en lista enlazada
- Encontrar el elemento del medio
- Eliminar duplicados de lista ordenada

### 4. 🌳 Árboles Binarios
- Implementar Árbol Binario de Búsqueda
- Recorridos del árbol (Inorder, Preorder, Postorder)
- Verificar si es un árbol de búsqueda válido
- Encontrar el nodo con valor mínimo
- Encontrar ancestro común más bajo (LCA)
- Verificar si es un árbol balanceado

### 5. 📊 Algoritmos de Ordenamiento
- Bubble Sort
- Selection Sort
- Insertion Sort
- Merge Sort
- Quick Sort
- Counting Sort
- Verificar si un array está ordenado
- Encontrar el k-ésimo elemento más pequeño

### 6. 🔍 Algoritmos de Búsqueda
- Búsqueda Lineal
- Búsqueda Binaria (Iterativa y Recursiva)
- Búsqueda por Interpolación
- Búsqueda Exponencial
- Búsqueda de Fibonacci
- Búsqueda en Array Rotado
- Búsqueda de Pico en Array
- Encontrar Elemento Faltante
- Búsqueda de Duplicados

### 7. 🕸️ Grafos
- Implementar Grafo No Dirigido
- Búsqueda en Profundidad (DFS)
- Búsqueda en Anchura (BFS)
- Detectar Ciclos en Grafo
- Ordenamiento Topológico
- Camino Más Corto (Dijkstra)
- Árbol de Expansión Mínima (Prim)
- Componentes Conectadas
- Verificar si es Bipartito
- Encontrar Puntos de Articulación

### 8. ⚡ Programación Dinámica
- Fibonacci con Memoización y Tabulación
- Problema de la Mochila (Knapsack)
- Subsecuencia Común Más Larga (LCS)
- Distancia de Levenshtein
- Problema del Cambio de Monedas
- Subsecuencia Creciente Más Larga (LIS)
- Problema del Viajante (TSP) - Versión Simplificada
- Partición de Conjunto
- Problema de la Cadena de Matrices

## 🛠️ Instalación y Uso

### Prerrequisitos
- Node.js (versión 14 o superior)
- npm o yarn

### Instalación
```bash
# Clonar el repositorio
git clone <url-del-repositorio>
cd 01-tyscript-intro

# Instalar dependencias
npm install

# Ejecutar el proyecto
npm run dev
```

### Uso
1. Abre tu navegador en `http://localhost:5173`
2. Verás una interfaz web con botones para cada categoría
3. Haz clic en cualquier botón para ejecutar los ejercicios correspondientes
4. Abre la consola del navegador para ver los resultados
5. Implementa las funciones marcadas con `TODO` en los archivos correspondientes

## 📁 Estructura del Proyecto

```
src/
├── exercises/           # Ejercicios de estructuras de datos y algoritmos
│   ├── 01-arrays-basics.ts
│   ├── 02-stacks-queues.ts
│   ├── 03-linked-lists.ts
│   ├── 04-trees-binary.ts
│   ├── 05-sorting-algorithms.ts
│   ├── 06-search-algorithms.ts
│   ├── 07-graphs.ts
│   ├── 08-dynamic-programming.ts
│   └── index.ts
├── topics/             # Temas básicos de TypeScript
│   ├── 01-basic-types.ts
│   ├── 02-basic-types.ts
│   └── ...
├── main.ts            # Archivo principal
└── style.css          # Estilos
```

## 💡 Cómo Trabajar con los Ejercicios

### 1. Entender el Problema
Cada ejercicio tiene comentarios explicando qué hacer:
```typescript
// TODO: Implementa el método push
push(elemento: T): void {
    // Agregar elemento al final de la pila
}
```

### 2. Implementar la Solución
Escribe tu código donde están los `TODO`:
```typescript
push(elemento: T): void {
    this.elementos.push(elemento);
}
```

### 3. Probar tu Código
Ejecuta las funciones de prueba para verificar:
```typescript
probarPila(); // Ejecuta las pruebas para la pila
```

### 4. Verificar Resultados
Los resultados aparecen en la consola del navegador con los valores esperados.

## 🎓 Niveles de Dificultad

- **🟢 Básico**: Arrays, funciones simples, tipos básicos
- **🟡 Intermedio**: Pilas, colas, listas enlazadas, algoritmos de ordenamiento
- **🔴 Avanzado**: Árboles, grafos, programación dinámica, algoritmos complejos

## 🏆 Consejos para el Aprendizaje

1. **Empieza por lo básico**: Comienza con arrays y ve progresando
2. **Implementa todo**: No solo leas, implementa cada ejercicio
3. **Prueba tu código**: Usa las funciones de prueba incluidas
4. **Experimenta**: Modifica los parámetros y ve qué pasa
5. **Consulta la documentación**: Usa la ayuda integrada cuando necesites

## 🔧 Comandos Útiles

```bash
# Ejecutar en modo desarrollo
npm run dev

# Construir para producción
npm run build

# Ejecutar TypeScript en modo watch
npm run type-check

# Ejecutar linting
npm run lint
```

## 📚 Recursos Adicionales

- [Documentación oficial de TypeScript](https://www.typescriptlang.org/docs/)
- [Visual Studio Code](https://code.visualstudio.com/) - Editor recomendado
- [TypeScript Playground](https://www.typescriptlang.org/play) - Para experimentar

## 🤝 Contribuir

¡Las contribuciones son bienvenidas! Si quieres agregar más ejercicios o mejorar los existentes:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 🙏 Agradecimientos

- A la comunidad de TypeScript por crear un lenguaje tan poderoso
- A todos los desarrolladores que contribuyen con ejercicios y mejoras
- A los estudiantes que usan este material para aprender

---

**¡Disfruta aprendiendo TypeScript con estos ejercicios! 🚀** 