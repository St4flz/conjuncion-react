# Logic Conjunction Calculator - Technical Documentation

Este documento detalla la arquitectura del sistema, la responsabilidad de cada archivo y el flujo de comunicación entre los componentes del proyecto.

## 🏗️ Arquitectura General

El proyecto sigue una arquitectura modular en React, dividida en cuatro capas principales:
1.  **Paginas (Pages):** Orquestadores de la vista y el flujo de usuario.
2.  **Componentes (Components):** UI reutilizable dividida en elementos base (`ui`) y capas estructurales (`layer`).
3.  **Servicios (Services):** Lógica de negocio y gestión de estado persistente en memoria.
4.  **Validadores (Validators):** Reglas de integridad para datos de entrada y sintaxis lógica.

---

## 📁 Estructura de Archivos

### 🚀 Core & Routing
-   `App.jsx`: Punto de entrada que define las rutas de la aplicación utilizando `react-router-dom`.
-   `index.css`: Contiene el sistema de diseño basado en Tailwind y variables CSS para los efectos de neón y animaciones.

### 📄 Páginas (Pages)
-   `Home.jsx`: Pantalla de inicio que introduce la aplicación.
-   `Loading.jsx`: Simulación de carga con un "pulso análogo" animado. Sirve como transición estética.
-   `Propositions.jsx`: Interfaz para ingresar proposiciones. Interactúa con `getPropositions` y `addProposition`.
-   `Operations.jsx`: Calculadora de expresiones lógicas. Permite construir la fórmula final usando variables (P, Q, R) y símbolos (∧, ()).
-   `Table.jsx`: Genera y muestra la interpretación en lenguaje natural y la tabla de verdad definitiva.

### 🛠️ Servicios (Services)
-   `Propositions.js`:
    -   Mantiene una lista en memoria de las proposiciones.
    -   Asigna automáticamente variables lógicas (P, Q, R...).
    -   Expone métodos CRUD (Add, Remove, Clear, Get).
-   `Operations.js`:
    -   Contiene el motor de cálculo lógico para la conjunción (1, 2 y 3 variables).
    -   **Traductor:** Convierte la expresión `(P ∧ Q)` en lenguaje natural humano reemplazando variables por el texto almacenado en `Propositions.js`.
    -   **Generador:** Crea la matriz de datos para la tabla de verdad (combinaciones de V/F).

### 🛡️ Validadores (Validators)
-   `Propositions.js`: Limpia el texto de entrada y verifica que no contenga caracteres prohibidos o palabras reservadas.
-   `Operations.js`: Verifica la sintaxis de la expresión: paréntesis balanceados, presencia de operadores entre variables y estructura correcta.

### 🧩 Componentes (Components)
#### Layer (Estructurales)
-   `StepBar.jsx`: Indicador visual de progreso en la parte superior. Cambia según la ruta actual.
-   `SlideBar.jsx`: Panel desplegable superior que permite gestionar las proposiciones desde cualquier pantalla.
-   `BinaryBackground.jsx`: Fondo con animación de lluvia binaria.
#### UI (Elementos base)
-   `Alert.jsx`: Modal de sistema para errores de validación con desenfoque de fondo.
-   `Button.jsx`: Botón genérico con variantes de diseño neón.

---

## 🔄 Flujo de Comunicación y Datos

1.  **Captura de Datos:** `Propositions.jsx` captura el texto -> Lo valida -> Si es válido, lo guarda en `Services/Propositions.js`.
2.  **Sincronización:** El `SlideBar.jsx` lee de `Services/Propositions.js` y permite borrarlos. Al borrar, un `callback` actualiza la página actual.
3.  **Construcción Lógica:** `Operations.jsx` recupera las variables registradas. La calculadora bloquea botones ya usados.
4.  **Procesamiento:** Validada la expresión, se navega a `Table.jsx`.
5.  **Renderizado Final:** `Table.jsx` llama a `generarTablaVerdad` en `Services/Operations.js`, el cual a su vez pide los textos originales a `Propositions.js` para generar el lenguaje natural.

---

## 🎨 Estética y Diseño
-   **Neon System:** Colores HSL y sombras difusas para el efecto "Glow".
-   **Animaciones:** Framer Motion para transiciones de página y despliegue del SlideBar.
