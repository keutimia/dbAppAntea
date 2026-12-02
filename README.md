# 🌸 Sistema de Gestión de Flores (CRUD + Autenticación)

Aplicación web desarrollada con **React (Vite)** en el Frontend y **Django REST Framework (DRF)** en el Backend para la gestión y administración de flores y sus características mediante operaciones CRUD completas y acceso autenticado.

---

## 1. Equipo y Responsabilidades

| Integrante | Rol / Módulo a cargo | Responsabilidades principales |
| :--- | :--- | :--- |
| **Vianca Viveros** | Líder / Frontend (Vistas y Navegación) | Estructura en React, vista de Login, página de Inicio (dos secciones), vista de detalle (Ver) e interfaz visual. |
| **Por definirse** | Frontend (Formularios y Estilos) | Formulario de Creación y Edición de flores, botón de retorno (Volver), función Eliminar e interfaz visual. |
| **Por definirse** | Backend (Base, PostgreSQL y Login) | Configuración de Django, conexión a PostgreSQL, CORS y autenticación por Token (`/api/login/`). |
| **Andrés Chavez** | Backend (Modelo y API CRUD) | Modelo `Flor`, serializadores, validaciones de datos y endpoints REST (`/api/flores/`). |

---

## 2. Contexto y Alcance funcional

El sistema permite a un usuario autenticado gestionar un registro de flores con sus características (nombre, color de pétalos, cantidad de pétalos, aroma y cuidados).

### Flujo de la aplicación:
1. **Autenticación (Login):** Verifica las credenciales del usuario contra el Backend. Si son válidas, almacena el Token de sesión y redirige a la página de **Inicio**.
2. **Página de Inicio (Dos secciones):**
   * **Sección Superior (Crear):** Contiene el acceso directo que lleva al formulario para registrar una nueva flor.
   * **Sección Inferior (Listado):** Muestra todas las flores registradas en la base de datos e incluye las acciones operativas por cada registro:
     * **Ver:** Muestra la ficha completa con todas las características de la flor seleccionada.
     * **Editar:** Abre el formulario precargado con los datos actuales de la flor para modificarlos y guardar los cambios.
     * **Eliminar:** Borra el registro de la base de datos y actualiza el listado inmediatamente.
3. **Navegación y Retorno:** Tanto la vista de formulario (Crear/Editar) como la vista de detalle (Ver) cuentan con un botón **"Volver al Inicio"** para retornar al listado principal sin perder la sesión.

---

## 3. Activación del Entorno Virtual (`venv`)

Para activar el entorno virtual del Backend desde PowerShell (ubicado en la raíz del proyecto), ejecuta los siguientes comandos:

```powershell
cd .\backend\
.\venv\Scripts\Activate.ps1
```
