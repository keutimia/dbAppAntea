# 🌸 Sistema de Gestión de Flores (CRUD + Autenticación)

Aplicación web desarrollada con **React (Vite)** en el Frontend y **Django REST Framework (DRF)** en el Backend para la gestión y administración de flores y sus características mediante operaciones CRUD completas y acceso autenticado.

---

## 1. Equipo y Responsabilidades

| Integrante | Rol / Módulo a cargo | Responsabilidades principales |
| :--- | :--- | :--- |
| **Benjamín Lagos** | Backend (Base y Login) | Creación del proyecto Django, configuración de `settings.py` (CORS y autenticación por Token), base de datos SQLite, migraciones y endpoint `/api/login/`. |
| **Andrés Chavez** | Backend (CRUD Flores) | Modelo `Flor`, serializadores y validaciones, vistas CRUD y registro de `/api/flores/` en `urls.py`. |
| **Vianca Viveros** | Líder / Frontend (Login, Inicio y Listado) | Proyecto en React, vista de Login, página de Inicio con sus dos secciones, listado de flores y acciones Ver y Eliminar. |
| **Benjamin Astorga** | Frontend (Formularios y Estilos) | Formularios de Creación y Edición de flores (incluyendo carga de imagen y estado automático según stock), botón "Volver" y diseño visual de la aplicación (colores, CSS). |

---

## 2. Contexto y Alcance funcional

El sistema permite a un usuario autenticado gestionar un catálogo de flores. Cada flor tiene **nombre** (obligatorio), **especie**, **stock** (obligatorio, entero mayor o igual a 0), **estado** ("Con stock" o "Sin stock"), **color** e **imagen** (opcional).

**Regla de negocio:** el estado se asigna automáticamente según el stock ingresado ("Con stock" si es mayor a 0 y "Sin stock" si es 0). Además, una flor con stock mayor a 0 no puede tener estado "Sin stock", lo cual se valida tanto en el Frontend como en el Backend.

### Flujo de la aplicación

1. **Autenticación (Login):** el usuario ingresa sus credenciales, el Frontend las envía a `POST /api/login/` y el Backend las valida. Si son correctas, devuelve un Token que se guarda en el `localStorage` del navegador y se redirige a **Inicio**.
2. **Página de Inicio (dos secciones):**
   * **Sección Superior (Crear):** botón que lleva al formulario para registrar una nueva flor.
   * **Sección Inferior (Listado):** muestra todas las flores registradas en la base de datos, con tres acciones por registro:
     * **Ver:** despliega un panel con las características de la flor seleccionada.
     * **Editar:** abre el formulario precargado con los datos actuales de la flor para modificarlos y guardar los cambios.
     * **Eliminar:** pide confirmación, borra el registro de la base de datos y actualiza el listado inmediatamente.
3. **Navegación y Retorno:** los formularios de Crear y Editar tienen un botón **"Volver"** para regresar a Inicio sin perder la sesión.
4. **Cerrar sesión:** invalida el Token en el Backend (`/api/logout/`), lo borra del navegador y regresa al Login.
5. **Rutas protegidas:** sin una sesión activa no se puede acceder a Inicio, Crear ni Editar; el usuario es redirigido al Login. Si el Token deja de ser válido, también se redirige automáticamente.

Todas las peticiones a `/api/flores/` deben enviar el Token en el header `Authorization: Token <token>`; sin él, el Backend responde **401 Unauthorized**.

### Frontend (React + Vite)

| Ruta | Componente | Descripción |
| :--- | :--- | :--- |
| `/` | `login.jsx` | Inicio de sesión |
| `/inicio` | `inicio.jsx` | Sección Crear + Listado con Ver, Editar y Eliminar |
| `/crear` | `CrearFlor.jsx` | Formulario para registrar una flor |
| `/editar/:id` | `EditarFlor.jsx` | Formulario precargado para editar una flor |

Los estilos generales están en `App.css` e `index.css`, con diseño adaptable a tablet y celular.

### Backend (Django REST Framework)

| Método | Endpoint | Requiere Token | Descripción |
| :--- | :--- | :---: | :--- |
| POST | `/api/login/` | No | Inicia sesión y devuelve el Token |
| POST | `/api/registro/` | No | Crea un usuario y devuelve su Token |
| POST | `/api/logout/` | Sí | Elimina el Token del usuario |
| GET | `/api/flores/` | Sí | Lista todas las flores |
| POST | `/api/flores/` | Sí | Crea una flor |
| GET | `/api/flores/<id>/` | Sí | Obtiene una flor |
| PUT / PATCH | `/api/flores/<id>/` | Sí | Edita una flor (completa / parcial) |
| DELETE | `/api/flores/<id>/` | Sí | Elimina una flor |

* **Base de datos:** SQLite. El archivo `db.sqlite3` se genera con `python manage.py migrate` y no se sube al repositorio, por lo que cada integrante trabaja con su propia base local.
* **CORS:** se permiten peticiones desde `http://localhost:5173` y `http://127.0.0.1:5173` (servidor de Vite).

---

## 3. Instalación y Ejecución

Se necesitan dos terminales: una para el Backend (puerto `8000`) y otra para el Frontend (puerto `5173`).

### Requisitos

* Python 3.12 o superior
* Node.js 20.19 o superior (o 22.12+) y npm

### Backend

Desde PowerShell, en la raíz del proyecto:

```powershell
cd .\backend\
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
pip install Pillow
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

* La librería `Pillow` es necesaria para el manejo y carga de imágenes en los registros de flores.
* La API queda disponible en `http://localhost:8000/api/` y el panel de administración en `http://localhost:8000/admin/`.
* El usuario creado con `createsuperuser` sirve para iniciar sesión en la aplicación.
* Las siguientes veces solo es necesario activar el entorno (`.\venv\Scripts\Activate.ps1`) y ejecutar `python manage.py runserver`.
* Si PowerShell no permite activar el entorno, ejecutar una sola vez: `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`

### Frontend

En otra terminal, desde la raíz del proyecto:

```powershell
cd .\frontend\
npm install
npm run dev
```

La aplicación queda disponible en `http://localhost:5173`. El Backend debe estar corriendo para poder iniciar sesión y gestionar las flores.

### Credenciales de acceso

La aplicación **no incluye usuarios por defecto**. Como la base de datos SQLite no se sube al repositorio, quien ejecute el proyecto debe crear su propio usuario antes de iniciar sesión:

```powershell
cd .\backend\
.\venv\Scripts\Activate.ps1
python manage.py createsuperuser
```

El comando solicita un nombre de usuario, un correo y una contraseña (la contraseña no se muestra mientras se escribe). Si la contraseña es muy simple, Django pedirá confirmación; para pruebas se puede aceptar con `y`.

Con ese usuario y contraseña se inicia sesión en la aplicación (`http://localhost:5173`) y en el panel de administración (`http://localhost:8000/admin/`).

Para cambiar la contraseña de un usuario existente: `python manage.py changepassword <usuario>`