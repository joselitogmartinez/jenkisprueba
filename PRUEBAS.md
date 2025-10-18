# Pruebas de la Calculadora Web Simple

Este proyecto incluye pruebas automatizadas para asegurar el correcto funcionamiento de la calculadora web. Las pruebas están escritas usando **Jest** y el entorno **jsdom** para simular el DOM del navegador.

## ¿Qué prueban?
Las pruebas verifican las operaciones básicas de la calculadora:

- **Suma:** Comprueba que la calculadora resuelve correctamente una suma (por ejemplo, `2+3` debe dar `5`).
- **Resta:** Verifica que la resta funciona correctamente (`5-2` debe dar `3`).
- **Multiplicación:** Asegura que la multiplicación es correcta (`4*3` debe dar `12`).
- **División:** Comprueba que la división funciona (`10/2` debe dar `5`).
- **Error de sintaxis:** Si se ingresa una operación inválida (como `2++2`), la calculadora debe mostrar `Error`.

## ¿Cómo se hacen las pruebas?

1. **Simulación del DOM:** Cada prueba crea un campo de texto simulado (`<input id="display">`) para imitar el display de la calculadora.
2. **Asignación de valores:** Se asigna una operación al campo de texto.
3. **Ejecución:** Se llama a la función `calculate()` para procesar la operación.
4. **Verificación:** Se compara el resultado mostrado en el display con el valor esperado usando `expect` de Jest.

## Ejemplo de una prueba
```js
test('suma', () => {
    document.body.innerHTML = '<input type="text" id="display">';
    document.getElementById('display').value = '2+3';
    calculate();
    expect(document.getElementById('display').value).toBe('5');
});
```

## ¿Cómo ejecutar las pruebas?

1. Instala las dependencias:
   ```sh
   npm install
   ```
2. Ejecuta las pruebas:
   ```sh
   npm test
   ```

Jest ejecutará todas las pruebas y mostrará si pasaron o fallaron.

---

**Nota:** Las pruebas usan `jsdom` para simular el entorno del navegador, por lo que no es necesario abrir la calculadora en un navegador para probar su lógica.
