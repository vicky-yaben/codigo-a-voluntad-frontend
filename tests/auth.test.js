import assert from 'node:assert/strict';
import { test } from 'node:test';
import { registrarCuenta, validarCredenciales } from '../src/api/auth.js';

test('valida usuario y límite de contraseña en bytes UTF-8', () => {
  assert.ok(validarCredenciales('ab', '12345678'));
  assert.ok(validarCredenciales('usuario', '1234567'));
  assert.equal(validarCredenciales('usuario', 'á'.repeat(36)), '');
  assert.ok(validarCredenciales('usuario', 'á'.repeat(37)));
});

test('el registro envía credenciales de sesión y devuelve la identidad de Passport', async context => {
  const user = { id: 'cuenta', role: 'colectivo', profileId: 'colectivo' };
  const datos = { usuario: 'organizacion', password: '12345678', tipoCuenta: 'colectivo', perfil: { nombre: 'Colectivo' } };
  context.mock.method(globalThis, 'fetch', async (url, opciones) => {
    assert.ok(url.endsWith('/api/auth/register'));
    assert.equal(opciones.method, 'POST');
    assert.equal(opciones.credentials, 'include');
    assert.deepEqual(JSON.parse(opciones.body), datos);
    return new Response(JSON.stringify({ user }), { status: 201 });
  });
  assert.deepEqual(await registrarCuenta(datos), user);
});

test('un usuario duplicado o una falla de red no se presentan como registro exitoso', async context => {
  const mock = context.mock.method(globalThis, 'fetch', async () => new Response(null, { status: 409 }));
  await assert.rejects(registrarCuenta({}), /ya está en uso/);
  mock.mock.mockImplementation(async () => { throw new Error('Sin conexión'); });
  await assert.rejects(registrarCuenta({}), /Sin conexión/);
});
