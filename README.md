# Login App - Desarrollo de Aplicaciones Móviles

Aplicación web simple que implementa una funcionalidad de inicio de sesión usando HTML, CSS y JavaScript.

## Funcionalidades

- Formulario de inicio de sesión.
- Validación de usuario y contraseña.
- Mensaje de error cuando las credenciales son incorrectas.
- Mensaje de acceso exitoso.
- Vista de bienvenida después del login.
- Botón para cerrar sesión.
- Proyecto listo para control de versiones con Git y GitHub.
- Proyecto listo para desplegar en Render como Static Site.

## Credenciales de prueba

Usuario:

```text
admin
```

Contraseña:

```text
123456
```

## Estructura del proyecto

```text
login-app-render/
├── index.html
├── styles.css
├── script.js
└── README.md
```

## Comandos para subir a GitHub

```bash
git init
git add .
git commit -m "Implementa login web"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/login-app-render.git
git push -u origin main
```

## Despliegue en Render

1. Entrar a https://render.com
2. Crear un nuevo servicio tipo **Static Site**
3. Conectar el repositorio de GitHub
4. Configurar:
   - Build Command: dejar vacío
   - Publish Directory: `.`
5. Presionar **Deploy**

## Autor

Proyecto desarrollado para el curso Desarrollo de Aplicaciones Móviles.
