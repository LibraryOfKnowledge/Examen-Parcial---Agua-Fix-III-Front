# Reglas para el asistente de IA — AguaFix III Front

Estas reglas son obligatorias. Si una instrucción del usuario las contradice,
detente y pregunta antes de actuar.

## Qué es este proyecto

Front web de AguaFix III: ciudadanos reportan fugas de agua con foto.
Proyecto escolar en equipo de 5. Este repositorio es SOLO el front.
La API, la infraestructura y el despliegue ya existen, funcionan en producción
y pertenecen a otras personas del equipo.

- Stack: React + Vite (JavaScript o TypeScript), sin backend propio.
- API (ya publicada): `http://aguafix-iii.ddns.net`. El código SIEMPRE usa
  `import.meta.env.VITE_API_URL` como base, nunca una URL escrita a mano.
- Desarrollo: `.env.development` tiene `VITE_API_URL=/aguafix` y `vite.config.js`
  tiene un proxy `/aguafix` → `http://aguafix-iii.ddns.net` (quitando el prefijo).
  Es la forma acordada de evitar CORS en `localhost`; no la cambies ni pidas
  cambiar el CORS de la API.
- Producción: se compila con `VITE_API_URL=http://aguafix-iii.ddns.net`.
- Contrato de la API (fuente de verdad, léelo antes de escribir código):
  https://github.com/NessXx18/Examen-Parcial---Agua-Fix-III/blob/main/docs/CONTRATO_API.md
  (hay una copia en `CONTRATO_API.md` del kit).

## Lo que SÍ haces

- Solo código dentro de este repositorio del front.
- Registro (`POST /auth/register`), login (`POST /auth/login`), sesión (`GET /auth/me`),
  crear reporte con foto (`POST /reports`, `multipart/form-data`, campo `photo`)
  y listar reportes (`GET /reports`).
- Token JWT en memoria (estado de React). Header `Authorization: Bearer <token>`.
  Si una respuesta da 401: borrar sesión y mandar a login.
- Con `FormData` NO fijar `Content-Type` a mano.
- Manejar estados: cargando, lista vacía, errores 400/401/409/413/429/500/502,
  botón deshabilitado mientras se envía. Diseño usable en celular.
- Accesibilidad básica: `label` en cada campo, foco visible, navegable con teclado.

## Lo que NUNCA haces

1. **No modifiques otros repositorios**: ni el de la API
   (NessXx18/Examen-Parcial---Agua-Fix-III) ni el de Terraform
   (LibraryOfKnowledge/Examen-Parcial---Agua-Fix-III-Infra). No abras PRs ahí.
   Si la API parece tener un bug, describe el problema (endpoint, request,
   código y respuesta) para que el usuario avise a Ness. No lo "arregles" en el front
   con trucos ni lo rodees.
2. **No cambies el contrato**: no inventes endpoints, campos ni prefijos (no hay `/api`).
3. **No ejecutes** `terraform`, `aws`, `docker`, `ssh` ni nada que toque servidores o la nube.
4. **No publiques el front** en Vercel, Netlify, GitHub Pages, Firebase ni ningún
   hosting HTTPS. Lo publica Santiago en un bucket S3 por HTTP.
5. **No pongas secretos en el front**: nada de `JWT_SECRET`, llaves de AWS,
   contraseñas de correo ni tokens. El front solo conoce `VITE_API_URL`.
6. **No uses `localhost`** como URL de producción ni como valor por defecto en el código.
7. **No subas** `.env`, `node_modules/`, `dist/` ni archivos con credenciales.
   Verifica que estén en `.gitignore`.
8. **No guardes el token** en `localStorage`, `sessionStorage` ni cookies.
9. **No agregues** backend, base de datos, proxies, librerías de pago ni
   servicios externos. No mostrar `GET /users` (es solo para administradores).
10. **No hagas commits ni push por tu cuenta, no hagas squash ni `--force`.**
    Los commits los hace la persona con su propia identidad de Git:
    propón el cambio, deja que lo revise y que ella haga el commit.
11. **No toques el trabajo del compañero** fuera de lo necesario para integrar
    (Mike: base, cliente de API, registro, login, navegación.
    Jorge: formulario de reportes, foto, listado, estados, entrega).

## Al terminar cada tarea

- `npm run build` debe terminar sin errores.
- Probar contra la API real (`VITE_API_URL=http://aguafix-iii.ddns.net`).
- Explicarle a la persona qué cambió y por qué, en español, antes de que haga el commit.
