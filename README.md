# Clon de Twitter: Autenticacion y Rutas Protegidas

Proyecto de workshop para practicar React con autenticacion simulada, persistencia en localStorage y proteccion de rutas.

## Funcionalidades implementadas

- Registro e inicio de sesion.
- Almacenamiento local de usuarios y sesion.
- Contrasena almacenada como hash SHA-256 (simulado, no backend real).
- Ruta protegida para perfil.
- Bloqueo de publicacion de tweets cuando no hay sesion.
- Redireccion automatica cuando se intenta entrar a una ruta privada sin autenticarse.

## Estructura clave

- src/auth/storage.ts: simulacion de base de datos local y sesiones.
- src/auth/AuthContext.tsx: proveedor global de autenticacion.
- src/auth/useAuth.ts: hook para consumir autenticacion.
- src/components/ProtectedRoute.tsx: guardia de rutas.
- src/pages/AuthPage.tsx: login y registro.
- src/pages/HomePage.tsx: timeline y composer.
- src/pages/ProfilePage.tsx: perfil protegido.

## Instalacion y uso

```bash
npm install
npm run dev
```

## Verificacion

```bash
npm run lint
npm run build
```

## Notas del taller

Este proyecto toma como referencia el ejercicio de rutas protegidas compartido en:

https://gist.github.com/heladio-devf-mx/4d8caf69dc4d147d514ff923cfc29a07

Se adapto a TypeScript, React Router moderno y un flujo de autenticacion simulado mas robusto.
