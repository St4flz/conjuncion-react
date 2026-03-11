/**
 * Valida que una expresión lógica sea sintácticamente correcta.
 * 
 * @param {string} expresion - La cadena de la expresión a validar.
 * @returns {Object} Un objeto con { valido: boolean, mensaje: string }.
 */
export function validarExpresion(expresion) {
    if (!expresion || expresion.trim() === '') {
        return { valido: false, mensaje: "La expresión no puede estar vacía." };
    }

    if (/\(\s*\)/.test(expresion)) {
        return { valido: false, mensaje: "La expresión contiene paréntesis vacíos '()'." };
    }

    // Rules for valid logical construction:
    // 1. Cannot have two variables together (e.g., PQ)
    if (/[PQR]{2,}/.test(expresion)) {
        return { valido: false, mensaje: "No pueden haber dos variables juntas sin un operador." };
    }

    // 2. Cannot have two operators together (e.g., ∧∧)
    if (/∧{2,}/.test(expresion)) {
        return { valido: false, mensaje: "No pueden haber dos operadores de conjunción juntos." };
    }

    // 3. Cannot end with an operator
    if (expresion.trim().endsWith('∧')) {
        return { valido: false, mensaje: "La expresión no puede terminar con un operador." };
    }

    // 4. Cannot start with an operator
    if (expresion.trim().startsWith('∧')) {
        return { valido: false, mensaje: "La expresión no puede empezar con un operador." };
    }

    // 5. Variable cannot be followed by opening parenthesis (e.g., P()
    if (/[PQR]\(/.test(expresion)) {
        return { valido: false, mensaje: "Falta un operador entre la variable y el paréntesis." };
    }

    // 6. Closing parenthesis cannot be followed by a variable (e.g., )P)
    if (/\)[PQR]/.test(expresion)) {
        return { valido: false, mensaje: "Falta un operador después del paréntesis." };
    }

    // 7. Prevent adjacent parentheses without operator (e.g., )( )
    if (/\)\(/.test(expresion)) {
        return { valido: false, mensaje: "Falta un operador entre los paréntesis." };
    }

    let balance = 0;
    for (let i = 0; i < expresion.length; i++) {
        if (expresion[i] === '(') {
            balance++;
        } else if (expresion[i] === ')') {
            balance--;
        }
        if (balance < 0) {
            return { valido: false, mensaje: "Hay un paréntesis de cierre ')' sin su correspondiente apertura." };
        }
    }

    if (balance !== 0) {
        return { valido: false, mensaje: "La expresión tiene paréntesis sin cerrar (no están balanceados)." };
    }

    return { valido: true, mensaje: "Expresión válida." };
}

