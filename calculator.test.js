const { calculate } = require('./script');

describe('Calculadora Simple', () => {
    test('suma', () => {
        document.body.innerHTML = '<input type="text" id="display">';
        document.getElementById('display').value = '2+7';
        calculate();
        expect(document.getElementById('display').value).toBe('5');
    });
    test('resta', () => {
        document.body.innerHTML = '<input type="text" id="display">';
        document.getElementById('display').value = '5-2';
        calculate();
        expect(document.getElementById('display').value).toBe('3');
    });
    test('multiplicación', () => {
        document.body.innerHTML = '<input type="text" id="display">';
        document.getElementById('display').value = '4*3';
        calculate();
        expect(document.getElementById('display').value).toBe('12');
    });
    test('división', () => {
        document.body.innerHTML = '<input type="text" id="display">';
        document.getElementById('display').value = '10/2';
        calculate();
        expect(document.getElementById('display').value).toBe('5');
    });
    test('error de sintaxis', () => {
        document.body.innerHTML = '<input type="text" id="display">';
        document.getElementById('display').value = '2++2';
        calculate();
        expect(document.getElementById('display').value).toBe('Error');
    });
});
