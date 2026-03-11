import { getPropositions } from './Propositions';

/**
 * Realiza la operación de conjunción para una proposición.
 * En lógica matemática, la conjunción de un solo elemento es el valor de la proposición misma.
 * 
 * @param {boolean} p - Valor de verdad de la proposición P.
 * @returns {Object} Estructura de datos con los valores de entrada y el resultado lógico.
 */
export function conjuncion_1(p) {
    return {
        variables: { P: !!p },
        etiquetas: { P: p ? 'V' : 'F' },
        expresion: "P",
        resultado: !!p,
        resultadoLabel: p ? 'V' : 'F'
    };
}

/**
 * Realiza la operación de conjunción para dos proposiciones (P ∧ Q).
 * La conjunción es verdadera (V) si y solo si ambas proposiciones son verdaderas.
 * 
 * @param {boolean} p - Valor de verdad de la proposición P.
 * @param {boolean} q - Valor de verdad de la proposición Q.
 * @returns {Object} Estructura de datos con los valores de entrada y el resultado lógico.
 */
export function conjuncion_2(p, q) {
    const res = p && q;
    return {
        variables: { P: !!p, Q: !!q },
        etiquetas: { P: p ? 'V' : 'F', Q: q ? 'V' : 'F' },
        expresion: "P ∧ Q",
        resultado: res,
        resultadoLabel: res ? 'V' : 'F'
    };
}

/**
 * Realiza la operación de conjunción para tres proposiciones (P ∧ Q ∧ R).
 * La conjunción es verdadera (V) si y solo si las tres proposiciones son verdaderas.
 * 
 * @param {boolean} p - Valor de verdad de la proposición P.
 * @param {boolean} q - Valor de verdad de la proposición Q.
 * @param {boolean} r - Valor de verdad de la proposición R.
 * @returns {Object} Estructura de datos con los valores de entrada y el resultado lógico.
 */
export function conjuncion_3(p, q, r) {
    const res = p && q && r;
    return {
        variables: { P: !!p, Q: !!q, R: !!r },
        etiquetas: { P: p ? 'V' : 'F', Q: q ? 'V' : 'F', R: r ? 'V' : 'F' },
        expresion: "P ∧ Q ∧ R",
        resultado: res,
        resultadoLabel: res ? 'V' : 'F'
    };
}

/**
 * Interpreta una expresión lógica y la convierte a una cadena de lenguaje natural.
 * Consume el servicio de proposiciones para obtener los significados reales.
 * 
 * @param {string} expresion - La expresión lógica original.
 * @returns {string} La expresión convertida a lenguaje natural.
 */
export function interpretarLenguajeNatural(expresion) {
    if (!expresion) return "";

    const props = getPropositions();
    const pText = props.find(p => p.variable === 'P')?.text || 'P';
    const qText = props.find(p => p.variable === 'Q')?.text || 'Q';
    const rText = props.find(p => p.variable === 'R')?.text || 'R';

    let texto = expresion.trim();

    // 1. Quitar paréntesis de proposiciones únicas: (P) -> P
    while (/\(\s*([PQR])\s*\)/gi.test(texto)) {
        texto = texto.replace(/\(\s*([PQR])\s*\)/gi, '$1');
    }

    // 2. Manejo de paréntesis para puntuación
    // Quitamos los de apertura, el de cierre se vuelve coma
    texto = texto.replace(/\(/g, '');
    texto = texto.replace(/\)/g, ',');

    // 3. Traducir símbolos y variables
    texto = texto.replace(/∧/g, ' y ');
    texto = texto.replace(/\bP\b/gi, pText);
    texto = texto.replace(/\bQ\b/gi, qText);
    texto = texto.replace(/\bR\b/gi, rText);

    // 4. Limpieza final de formato
    texto = texto.replace(/\s+/g, ' ');                  // Espacios simples
    texto = texto.replace(/,\s*,/g, ',');                // Evitar comas dobles al procesar
    texto = texto.replace(/[\s,]*[,][\s,]*/g, ', ');     // Normalizar ", "

    // 5. Eliminar comas residuales SOLO en los extremos
    // Esto asegura que la coma del medio (de un paréntesis) se mantenga
    return texto.trim().replace(/^,|,$/g, '').trim();
}

/**
 * Identifica qué proposiciones (P, Q, R) están presentes en la expresión.
 * 
 * @param {string} expresion - La expresión lógica.
 * @returns {string[]} Un array con las variables únicas encontradas (ej: ['P', 'Q']).
 */
export function obtenerVariablesPresentes(expresion) {
    const variables = [];
    if (/\bP\b/gi.test(expresion)) variables.push('P');
    if (/\bQ\b/gi.test(expresion)) variables.push('Q');
    if (/\bR\b/gi.test(expresion)) variables.push('R');
    return variables;
}

/**
 * Genera la estructura completa de una tabla de verdad para una expresión de conjunción.
 * Soporta expresiones con 1, 2 o 3 proposiciones diferentes.
 * 
 * @param {string} expresion - La expresión lógica (ej: "P ∧ Q").
 * @returns {Object} Un objeto con los encabezados y las filas de la tabla.
 */
export function generarTablaVerdad(expresion) {
    const varsPresentes = obtenerVariablesPresentes(expresion);
    const n = varsPresentes.length;

    if (n === 0) return { error: "No se encontraron variables válidas (P, Q, R)." };

    const filas = [];
    const numFilas = Math.pow(2, n);

    // Generar todas las combinaciones (de V a F para seguir orden estándar)
    for (let i = 0; i < numFilas; i++) {
        const valores = {};
        varsPresentes.forEach((v, index) => {
            const divisor = Math.pow(2, n - 1 - index);
            valores[v] = Math.floor(i / divisor) % 2 === 0;
        });

        // Evaluar usando la función de conjunción correspondiente
        let resultadoData;
        const vals = varsPresentes.map(v => valores[v]);

        if (n === 1) {
            resultadoData = conjuncion_1(vals[0]);
        } else if (n === 2) {
            resultadoData = conjuncion_2(vals[0], vals[1]);
        } else if (n === 3) {
            resultadoData = conjuncion_3(vals[0], vals[1], vals[2]);
        }

        filas.push({
            valores: valores,
            etiquetas: resultadoData.etiquetas,
            resultado: resultadoData.resultado,
            resultadoLabel: resultadoData.resultadoLabel
        });
    }

    return {
        expresion: expresion,
        naturalLanguage: interpretarLenguajeNatural(expresion),
        variables: varsPresentes,
        filas: filas
    };
}