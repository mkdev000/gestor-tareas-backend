# ✅ KmTask — Gestor de Tareas (Backend)

API REST del gestor de tareas KmTask. Gestiona el registro e inicio de sesión de usuarios y las operaciones sobre sus tareas, protegiendo cada ruta con autenticación mediante token (JWT) para que cada usuario solo pueda acceder a su propia información.

🔗 Repositorio del frontend: [gestor-tareas-frontend](https://github.com/mkdev000/gestor-tareas-frontend)

---

## Características principales

- 🔐 **Autenticación segura**: contraseñas encriptadas con bcrypt, nunca almacenadas en texto plano.
- 🎟️ **Sesión con JWT**: tokens firmados con expiración de 2 horas, verificados en cada petición protegida mediante middleware propio.
- ✅ **CRUD completo de tareas**: crear, listar, actualizar y borrar, siempre filtrado por el usuario autenticado.
- 🔒 **Aislamiento por usuario**: ninguna operación permite acceder o modificar tareas de otra persona, verificado tanto en el token como en cada consulta SQL.
- ⚙️ **Conexión resiliente a la base de datos**: uso de *connection pooling* con reconexión automática.

---

## 🛠️ Tecnologías utilizadas

**Backend**
- <img src="https://skillicons.dev/icons?i=nodejs" width="20" height="20" alt="Node.js"/> **Node.js** – Entorno de ejecución del servidor.
- <img src="https://skillicons.dev/icons?i=express" width="20" height="20" alt="Express"/> **Express** – Framework para definir las rutas de la API.
- <img src="https://skillicons.dev/icons?i=mysql" width="20" height="20" alt="MySQL"/> **MySQL** – Base de datos relacional, alojada en [Aiven](https://aiven.io).
- **bcrypt** – Encriptación de contraseñas mediante hash de un solo sentido.
- **jsonwebtoken (JWT)** – Generación y verificación de tokens de sesión.
- **mysql2** – Driver de conexión a MySQL con soporte de *pooling* y promesas.
- **dotenv** – Gestión de variables de entorno sensibles.
- **cors** – Habilita las peticiones desde el frontend.

---

## Instalación local

```bash
git clone https://github.com/mkdev000/gestor-tareas-backend.git
cd gestor-tareas-backend
npm install
```

Crea un archivo `.env` en la raíz con tus propias credenciales:

```env
DB_HOST=tu_host_de_aiven
DB_PORT=tu_puerto
DB_USER=tu_usuario
DB_PASSWORD=tu_contraseña
DB_NAME=gestor_tareas
JWT_SECRET=una_frase_larga_y_dificil_de_adivinar
```

```bash
node index.js
```

El servidor arranca por defecto en `http://localhost:3000`.

---

## 📡 Endpoints principales

| Método | Ruta | Descripción | Protegida |
|---|---|---|---|
| POST | `/api/auth/register` | Registra un usuario nuevo | No |
| POST | `/api/auth/login` | Inicia sesión y devuelve un token | No |
| GET | `/api/tareas` | Lista las tareas del usuario autenticado | Sí |
| POST | `/api/tareas` | Crea una tarea nueva | Sí |
| PUT | `/api/tareas/:id` | Actualiza una tarea existente | Sí |
| DELETE | `/api/tareas/:id` | Elimina una tarea | Sí |

Las rutas protegidas requieren la cabecera `Authorization: Bearer <token>`.

---

## 🚀 Despliegue

- **Backend**: desplegado en [Render](https://render.com)
- **Base de datos**: [Aiven](https://aiven.io) (MySQL, plan gratuito)

> Nota: en producción, este backend se despliega junto con el de otro proyecto propio ([Rutlink](https://github.com/mkdev000/acortador-urls-backend)) en un único servicio consolidado, como optimización de los recursos gratuitos disponibles.

---

## 📁 Estructura del proyecto

```
backend/
├── routes/
│   ├── auth.js           # Registro y login
│   └── tareas.js         # CRUD de tareas
├── middleware/
│   └── verificarToken.js # Verificación del token JWT
├── db.js                 # Conexión a MySQL
├── index.js               # Servidor Express y montaje de rutas
└── package.json
```

---

## Proyecto relacionado

- [Frontend de KmTask](https://github.com/mkdev000/gestor-tareas-frontend)

---

## 📄 Licencia

Este proyecto está bajo la licencia [MIT](LICENSE).

## 👤 Autor

Desarrollado con ❤️ por [Kevin Mecinas](https://github.com/mkdev000)

---

## 📬 Contacto

- <img src="https://skillicons.dev/icons?i=gmail" width="20" height="20" alt="Email"/> [kevin009673@gmail.com](mailto:kevin009673@gmail.com)
- <img src="https://skillicons.dev/icons?i=linkedin" width="20" height="20" alt="LinkedIn"/> [Kevin Mecinas Jiménez](https://www.linkedin.com/in/kevin-mecinas-jim%C3%A9nez-46860a429/)
- <img src="https://skillicons.dev/icons?i=github" width="20" height="20" alt="GitHub"/> [@mkdev000](https://github.com/mkdev000)
