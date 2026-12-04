# AguaFix III · Entrega

## Enlaces

- [Repositorio del front](https://github.com/LibraryOfKnowledge/Examen-Parcial---Agua-Fix-III-Front)
- [Repositorio de la API](https://github.com/NessXx18/Examen-Parcial---Agua-Fix-III)
- [Repositorio de Terraform](https://github.com/LibraryOfKnowledge/Examen-Parcial---Agua-Fix-III-Infra)
- [Imagen de la API en Docker Hub](https://hub.docker.com/r/1nxss/aguafix-api)
- [API en producción](http://aguafix-iii.ddns.net/)
- [Sitio del front para la demostración](http://equipo512nrmsj-aguafix-iii-front.s3-website.us-east-2.amazonaws.com)
- Video final pendiente de subir y enlazar.

## Integrantes

| Integrante | Matrícula | Responsabilidad |
| --- | --- | --- |
| Néstor Zaragoza (Ness) | Pendiente | API e integración |
| Santiago Martínez Juárez | Pendiente | Terraform y publicación del front |
| Diego Roa | Pendiente | Despliegue de la API |
| Miguel Chavez (Mike) | Pendiente | Base del front, registro y sesión |
| Jorge Zúñiga | Pendiente | Reportes y coordinación del video |

## Verificación del front

1. Ejecutar `npm install` y `npm run build`. Para desarrollo, `npm run dev` usa el proxy de Vite.
2. Una vez publicado el front, abrir el sitio con la barra de direcciones visible. Registrar una cuenta de prueba e iniciar sesión.
3. Llenar un reporte, seleccionar `prueba-fuga.png` del kit y mostrar la vista previa antes de enviar.
4. Confirmar el mensaje de éxito y el reporte con su foto en la lista. Abrir su `photoUrl` desde [el listado de la API](http://aguafix-iii.ddns.net/reports) para comprobar la imagen. Cerrar sesión.
5. Santiago verifica el objeto correspondiente en `reports/` y que llegó el correo de ese reporte.

## Guion del video

| Inciso | Qué se ve | Quién | Estado |
| --- | --- | --- | --- |
| a | `terraform apply` con la IP y la URL del dominio en los outputs | Santiago | Grabado según el kit |
| b | Cambio en la API, commit y push a `main` | Santiago | Grabado según el kit |
| c | Pasos `publish` y `deploy` en verde en GitHub Actions | Santiago | Grabado según el kit |
| d | Imagen actualizada en Docker Hub | Santiago | Grabado según el kit |
| e | Cambio visible en la API publicada | Santiago | Grabado según el kit |
| f1 | Registro, login, alta con foto y listado en el front publicado | Mike o Jorge | Pendiente |
| f2 | Objeto de la foto en el bucket S3 y correo recibido | Santiago | Pendiente |
| g | `terraform destroy` | Santiago | Pendiente, después de la fecha del examen |

Juntar los clips de a a f en un solo video. Subirlo a Drive con acceso para el profesor o a YouTube como no listado. Verificar el enlace en incógnito y entregar antes de las 23:59 del 3 de diciembre de 2026. Agregar g al final y volver a entregar después de grabarlo.
