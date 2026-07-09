# FrontApiBooks — Frontend

Aplicación web desarrollada con **Angular** que consume una API REST para la gestión de un sistema de **libros y categorías**. Este repositorio contiene únicamente la capa **Frontend**; la API y la lógica de negocio se encuentran en el repositorio del backend.

**Backend:** [ApiLibros](https://github.com/arielalmeida04/ApiLibros)

---

## Sobre el proyecto

Proyecto full stack en desarrollo que implementa un **CRUD** para administrar **categorías** y **libros**. La arquitectura separa responsabilidades entre cliente (Angular) y servidor (Spring Boot), comunicándose mediante HTTP.

### Estado actual

| Módulo     | Estado                                              |
|------------|-----------------------------------------------------|
| Categorías | Listado de todas las categorías (GET) — implementado |
| Categorías | Crear, editar y eliminar — en desarrollo            |
| Libros     | Pendiente                                           |

En esta etapa, el frontend consume el endpoint de categorías, obtiene el listado completo y lo muestra en una tabla. También se preparó la consulta por ID como base para funcionalidades futuras.

### Funcionalidades implementadas

- Consumo de API REST con autenticación **Basic Auth**
- Servicio dedicado para categorías (`CategoriasService`)
- Visualización del listado en tabla responsive con **Bootstrap**
- Estructura modular por componentes (`Navbar`, `Body`)

---

## Stack tecnológico

### Frontend (este repositorio)

| Tecnología        | Versión   | Uso                                      |
|-------------------|-----------|------------------------------------------|
| Angular           | 16        | Framework SPA                            |
| TypeScript        | 5.1       | Lenguaje principal                       |
| Bootstrap         | 5.3       | Estilos y componentes UI                 |
| RxJS              | 7.8       | Programación reactiva (Observables)      |
| Angular HttpClient| —         | Comunicación con la API REST             |
| Karma + Jasmine   | —         | Pruebas unitarias                        |

### Backend ([ApiLibros](https://github.com/arielalmeida04/ApiLibros))

| Tecnología              | Uso                                      |
|-------------------------|------------------------------------------|
| Java 17                 | Lenguaje                                 |
| Spring Boot 3.5         | Framework backend                        |
| Spring Data JPA         | Persistencia                             |
| Spring Security         | Seguridad y autenticación                |
| MySQL                   | Base de datos                            |
| SpringDoc OpenAPI       | Documentación de la API                  |
| JWT (jjwt)              | Tokens de autenticación                  |
| Maven                   | Gestión de dependencias                  |

---

## Requisitos previos

- [Node.js](https://nodejs.org/) (v18 o superior recomendado)
- [npm](https://www.npmjs.com/) (incluido con Node.js)
- [Angular CLI](https://angular.io/cli) 16.x
- Backend **ApiLibros** corriendo en `http://localhost:8080`

---

## Cómo iniciar el proyecto

### 1. Clonar el repositorio

```bash
git clone <url-de-este-repositorio>
cd FrontApiBooks
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Levantar el backend

Cloná y ejecutá el backend desde [ApiLibros](https://github.com/arielalmeida04/ApiLibros). La API debe estar disponible en:

```
http://localhost:8080/v1/categorias
```

> **Nota:** El frontend usa autenticación Basic Auth con las credenciales `admin` / `admin` (configuradas en `CategoriasService`).

### 4. Iniciar el servidor de desarrollo

```bash
npm start
```

O, de forma equivalente:

```bash
ng serve
```

La aplicación quedará disponible en **http://localhost:4200/**. Los cambios en el código se recargan automáticamente.

---

## Scripts disponibles

| Comando         | Descripción                              |
|-----------------|------------------------------------------|
| `npm start`     | Servidor de desarrollo (`ng serve`)      |
| `npm run build` | Compilación para producción              |
| `npm test`      | Ejecución de pruebas unitarias           |
| `npm run watch` | Compilación en modo watch (desarrollo)   |

---

## Estructura del proyecto

```
src/
├── app/
│   ├── Components/
│   │   ├── navbar/          # Barra de navegación
│   │   └── body/              # Tabla de categorías
│   ├── Services/
│   │   └── categorias.service.ts   # Consumo de la API
│   ├── app.component.*
│   └── app.module.ts
├── index.html
├── main.ts
└── styles.css
```

---

## Próximos pasos

- Completar el CRUD de categorías (crear, editar, eliminar)
- Implementar el módulo de libros
- Mejorar la búsqueda por ID en la interfaz
- Agregar manejo de errores y estados de carga

---

## Autor

**Ariel Almeida** — Proyecto de demostración full stack (Angular + Spring Boot + MySQL)
