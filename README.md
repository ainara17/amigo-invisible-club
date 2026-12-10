# 🎁 Amigo Invisible Club 🎁

> Un sorteo, un secreto, una sorpresa.

## Descripción

Amigo Invisible Club es una aplicación web desarrollada con React que permite organizar un amigo invisible de forma sencilla e intuitiva.

La aplicación permite añadir participantes, establecer un presupuesto máximo, indicar los intereses de cada persona y realizar un sorteo aleatorio.

Además, dispone de un catálogo de productos que permite consultar ideas de regalos teniendo en cuenta los gustos del destinatario y el presupuesto establecido.

El proyecto se desarrolla exclusivamente en el frontend, sin necesidad de un backend propio ni una base de datos. La información se almacena en localStorage y los productos se obtienen mediante una API externa.

## Objetivos

- Consolidar los conocimientos adquiridos sobre React.
- Implementar la navegación mediante React Router.
- Utilizar layouts compartidos mediante Outlet.
- Gestionar estados y formularios.
- Consumir una API REST externa.
- Implementar la persistencia de datos mediante localStorage.
- Aplicar el principio de separación de responsabilidades.
- Desarrollar una interfaz intuitiva, responsive y visualmente cuidada.

## Funcionalidades previstas

### Amigo invisible

- Establecer un presupuesto máximo por regalo.
- Añadir y eliminar participantes.
- Seleccionar intereses a partir de las categorías de la API.
- Añadir intereses personalizados.
- Realizar un sorteo aleatorio.
- Evitar que un participante se asigne a sí mismo.
- Revelar individualmente el destinatario.
- Reiniciar el sorteo.
- Conservar los datos mediante localStorage.

### Catálogo de regalos

- Consultar productos de una API externa.
- Buscar productos por nombre.
- Filtrar productos por categoría y precio.
- Mostrar los intereses del destinatario asignado.
- Consultar ideas de regalos según sus gustos y presupuesto.

## Tecnologías

| Tecnología | Utilidad |
|---|---|
| React | Desarrollo de la interfaz |
| Vite | Entorno de desarrollo |
| JavaScript | Lógica de la aplicación |
| React Router | Navegación entre páginas |
| CSS Modules | Estilos de componentes y páginas |
| CSS | Estilos globales y diseño responsive |
| DummyJSON | API externa de productos |
| LocalStorage | Persistencia de datos |
| Lucide React | Iconografía |
| Git y GitHub | Control de versiones |

## API externa

Para obtener los productos y sus categorías se utilizará DummyJSON, una API REST gratuita que no requiere una API key para estas consultas.

- Documentación: https://dummyjson.com/docs/products
- URL base: https://dummyjson.com

### Endpoints previstos

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/products?limit=0` | Obtener todos los productos |
| GET | `/products/categories` | Obtener las categorías disponibles |

Los productos y precios proporcionados por la API son datos de demostración y tienen una finalidad orientativa.

## Páginas y rutas

La navegación se gestionará mediante React Router y un layout compartido que utilizará Outlet.

| Ruta | Página | Descripción |
|---|---|---|
| `/` | HomePage | Presentación de la aplicación |
| `/draw` | DrawPage | Configuración y gestión del sorteo |
| `/results` | ResultsPage | Revelación del destinatario |
| `/products` | ProductsPage | Catálogo de regalos |

## Estructura del proyecto

La organización inicial del proyecto seguirá el principio de separación de responsabilidades, diferenciando la presentación, la lógica y el acceso a los datos.

```text
amigo-invisible-club/
├── docs/
│   └── memoria-tecnica.pdf
├── public/
├── src/
│   ├── assets/
│   │   ├── images/
│   │   └── illustrations/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.jsx
│   │   │   └── Footer.jsx
│   │   ├── draw/
│   │   │   ├── ParticipantForm.jsx
│   │   │   ├── ParticipantList.jsx
│   │   │   └── GiftReveal.jsx
│   │   └── products/
│   │       ├── ProductCard.jsx
│   │       └── RecipientPanel.jsx
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   ├── DrawPage.jsx
│   │   ├── ResultsPage.jsx
│   │   └── ProductsPage.jsx
│   ├── layouts/
│   │   └── MainLayout.jsx
│   ├── hooks/
│   │   ├── useLocalStorage.js
│   │   └── useProducts.js
│   ├── services/
│   │   └── productsService.js
│   ├── utils/
│   │   └── generateDraw.js
│   ├── styles/
│   ├── App.jsx
│   └── main.jsx
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

Esta estructura es provisional y podrá adaptarse durante el desarrollo.

## Componentes principales

| Componente | Responsabilidad |
|---|---|
| Navbar | Gestionar la navegación principal |
| Footer | Mostrar el pie de página |
| ParticipantForm | Recoger los datos de los participantes |
| ParticipantList | Mostrar y eliminar participantes |
| GiftReveal | Mostrar el destinatario asignado |
| ProductCard | Representar la información de un producto |
| RecipientPanel | Mostrar los gustos y presupuesto del destinatario |

## Persistencia de datos

La aplicación utilizará localStorage para conservar:

- El presupuesto establecido.
- Los participantes y sus intereses.
- Los resultados del sorteo.
- El destinatario activo.

Los datos se conservarán al recargar la página o cerrar el navegador, siempre que no se elimine el almacenamiento local.

## Diseño e identidad visual

La aplicación contará con una estética navideña, cálida y acogedora, combinando ilustraciones, elementos decorativos y una interfaz sencilla.

### Paleta de colores inicial

| Color | HEX | Utilidad |
|---|---|---|
| Crema | `#FAF5EB` | Fondo principal |
| Rojo navideño | `#A83232` | Color principal |
| Verde bosque | `#465C45` | Color secundario |
| Beige | `#F2E5D3` | Fondos secundarios |
| Rosa suave | `#F2D1C8` | Elementos decorativos |
| Negro cálido | `#292521` | Textos |

### Tipografías previstas

- **Playfair Display:** títulos y encabezados.
- **Inter:** textos y elementos de interfaz.

El diseño se adaptará a diferentes tamaños de pantalla mediante técnicas de diseño responsive.

## Instalación y ejecución

### Requisitos previos

- Node.js.
- npm.
- Git.

### Instalación de dependencias

```bash
npm install
```

### Ejecutar el proyecto en desarrollo

```bash
npm run dev
```

### Generar la versión de producción

```bash
npm run build
```

### Previsualizar la versión de producción

```bash
npm run preview
```

## Control de versiones

El desarrollo seguirá una metodología basada en Git Flow y Conventional Commits.

### Ramas

- `main`: versión estable del proyecto.
- `develop`: rama principal de desarrollo.
- `feature/*`: desarrollo de funcionalidades.
- `docs`: documentación inicial.
- `fix/*`: corrección de errores.

### Tipos de commits

- `feat`: incorporación de funcionalidades.
- `fix`: corrección de errores.
- `docs`: cambios en la documentación.
- `style`: cambios de formato.
- `refactor`: reorganización del código.
- `test`: incorporación o modificación de pruebas.
- `chore`: tareas de configuración y mantenimiento.


## Limitaciones

- Solo se podrá gestionar un amigo invisible activo a la vez.
- No existe un backend propio ni una base de datos.
- No se requiere registro ni autenticación.
- Los datos se almacenan únicamente en el navegador.
- No existe sincronización entre dispositivos.
- Los resultados no cuentan con privacidad real entre participantes.
- Los productos de DummyJSON son orientativos y no se pueden comprar desde la aplicación.

## 📚 Documentación

- [Memoria técnica del proyecto](./docs/memoria-tecnica.pdf)

## 👩‍💻 Autora

**Ainara Uranga**

Proyecto individual desarrollado durante el módulo de React del bootcamp de desarrollo web.

---

🎄 Amigo Invisible Club — Un sorteo, un secreto, una sorpresa.