Sistema de Gestión para Restaurante "Los Delfines"
Este es un proyecto full-stack diseñado para gestionar las operaciones del restaurante "Los Delfines". Incluye un backend robusto construido con NestJS y un frontend funcional construido con React.

Tecnologías Utilizadas
Backend
Framework: NestJS

Lenguaje: TypeScript

Base de Datos: PostgreSQL

ORM: TypeORM

Validación: class-validator, class-transformer

Frontend
Librería: React

Lenguaje: TypeScript

Herramienta de Construcción: Vite

Cliente HTTP: Axios

Ruteo: React Router DOM

Requisitos Previos
Antes de empezar, asegúrate de tener instalado lo siguiente en tu sistema:

Node.js (versión 18 o superior)

npm (generalmente viene con Node.js)

PostgreSQL (un servidor de base de datos local)

Una herramienta para gestionar la base de datos como pgAdmin

Guía de Instalación y Ejecución
Sigue estos pasos para poner en marcha el proyecto en tu máquina local.

1. Configuración del Backend
# 1. Clona el repositorio
git clone https://github.com/Jhonateb/proydesweb.git

pon: cd restaurante-delfines-backend

# 2. Instala las dependencias
npm install

# 3. Configura la base de datos
 - Abre pgAdmin y crea una nueva base de datos vacía.
- Por ejemplo, puedes llamarla: restaurante_delfines_db

# 4. Configura las variables de entorno
#    - Copia el archivo .env.example y renómbralo a .env
cp .env.example .env

- Abre el nuevo archivo .env y rellena tus credenciales de PostgreSQL.
      DB_USERNAME=tu_usuario_de_postgres
      DB_PASSWORD=tu_contraseña_secreta
      DB_DATABASE=restaurante_delfines_db

# 5. Inicia el servidor del backend
npm run start:dev

El servidor del backend estará corriendo en http://localhost:3001.

Nota Importante sobre la Base de Datos: El proyecto utiliza synchronize: true de TypeORM en modo de desarrollo. Esto significa que las tablas se crearán y actualizarán automáticamente en tu base de datos la primera vez que inicies el servidor. No necesitas un archivo .sql para empezar.

2. Configuración del Frontend
Abre una nueva terminal para estos pasos.

# 1. Navega a la carpeta del frontend
cd restaurante-delfines-frontend

# 2. Instala las dependencias
npm install

# 3. Inicia la aplicación de React
npm run dev

La aplicación del frontend estará disponible en http://localhost:5173 (o el puerto que indique la terminal).

¡Y listo! Con ambos servidores corriendo, la aplicación debería ser completamente funcional.