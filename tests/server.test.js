
const request = require('supertest');
const app = require('../server');

describe('Pruebas de la aplicación Hola Mundo', () => {

    test('Debe mostrar la página principal correctamente', async () => {
        const response = await request(app).get('/');

        expect(response.statusCode).toBe(200);
        expect(response.headers['content-type']).toMatch(/html/);
    });

    test('Debe cargar el archivo CSS correctamente', async () => {
        const response = await request(app).get('/styles.css');

        expect(response.statusCode).toBe(200);
        expect(response.headers['content-type']).toMatch(/css/);
    });

});
