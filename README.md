<div align="center">

  <h1>
    <img src="./public/favicon.svg" alt="Logo" width="44" align="absmiddle">
    Amigo Invisible Club
  </h1>

  <img src="docs/HeroAmigoInvisible.png"
       alt="Amigo Invisible Club — HomePage"
       width="100%">

  <img src="https://img.shields.io/badge/React-591C20?style=flat-square&logo=react&logoColor=white">
  <img src="https://img.shields.io/badge/Vite-591C20?style=flat-square&logo=vite&logoColor=white">
  <img src="https://img.shields.io/badge/JavaScript-591C20?style=flat-square&logo=javascript&logoColor=white">
  <img src="https://img.shields.io/badge/CSS-591C20?style=flat-square&logo=css&logoColor=white">

  <br>

</div>

## Descripción

Amigo Invisible Club es una aplicación web desarrollada con React que facilita la organización de un amigo invisible navideño y la búsqueda de regalos personalizados.

La aplicación permite gestionar participantes, establecer un presupuesto máximo, registrar sus intereses y realizar un sorteo aleatorio. Además, incorpora un catálogo de productos con filtros y recomendaciones basadas en los gustos y el presupuesto del destinatario asignado.

El proyecto se desarrolla exclusivamente en el frontend, sin backend propio ni una base de datos. La información de los participantes del sorteo se conserva mediante localStorage y los productos se obtienen a través de una API REST externa.

## Índice

- [Objetivos](#objetivos)
- [Funcionalidades](#funcionalidades)
- [Tecnologías](#tecnologías)
- [Instalación y ejecución](#instalación-y-ejecución)
- [Funcionamiento de la aplicación](#funcionamiento-de-la-aplicación)
- [Páginas y rutas](#páginas-y-rutas)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Componentes principales](#componentes-principales)
- [Aspectos técnicos destacados](#aspectos-técnicos-destacados)
- [API externa](#api-externa)
- [Diseño e identidad visual](#diseño-e-identidad-visual)
- [Control de versiones](#control-de-versiones)
- [Limitaciones](#limitaciones)
- [Futuras mejoras](#futuras-mejoras)
- [Documentación](#documentación)
- [Autoría y licencia](#autoría-y-licencia)

## Objetivos

- Consolidar los conocimientos adquiridos durante el módulo de React.
- Desarrollar una aplicación mediante componentes funcionales y reutilizables.
- Implementar la navegación mediante React Router y layouts compartidos.
- Gestionar estados locales y compartidos.
- Utilizar hooks nativos y personalizados.
- Consumir una API REST externa.
- Implementar la persistencia de datos mediante localStorage.
- Aplicar el principio de separación de responsabilidades.
- Diseñar una experiencia de usuario intuitiva, responsive y visualmente coherente.
- Aplicar buenas prácticas de desarrollo y control de versiones.

## Funcionalidades

### Organización del amigo invisible

- Establecer un presupuesto máximo por regalo.
- Añadir y eliminar participantes.
- Seleccionar intereses mediante las categorías de productos disponibles de la API.
- Añadir intereses personalizados.
- Validar los datos introducidos en los formularios.
- Evitar participantes con nombres duplicados.
- Realizar un sorteo aleatorio sin autoasignaciones ni destinatarios duplicados.
- Revelar individualmente el destinatario asignado.
- Consultar los intereses y el presupuesto del destinatario.
- Ocultar el resultado después de consultarlo.
- Repetir o reiniciar el sorteo.
- Conservar los datos mediante localStorage.

### Catálogo de regalos

- Consultar productos obtenidos de una API externa.
- Buscar productos por nombre.
- Filtrar productos por categoría y precio máximo.
- Ordenar productos por precio y valoración.
- Consultar imágenes, nombres, categorías, precios y valoraciones.
- Mostrar la información del destinatario activo.
- Obtener recomendaciones según sus intereses y presupuesto.
- Restablecer los filtros y desactivar las recomendaciones.
- Mostrar estados de carga, error y ausencia de resultados.

## Tecnologías

| Tecnología | Utilidad |
|---|---|
| React | Desarrollo de interfaces mediante componentes funcionales. |
| Vite | Entorno de desarrollo y compilación del proyecto. |
| JavaScript | Lógica, gestión de datos e interactividad. |
| React Router | Navegación entre páginas y gestión de rutas. |
| Context API | Gestión del estado compartido de la aplicación. |
| CSS Modules | Encapsulación de los estilos de páginas y componentes. |
| CSS | Estilos globales, diseño responsive y efectos visuales. |
| DummyJSON | API REST externa de productos y categorías. |
| LocalStorage | Persistencia de los datos en el navegador. |
| Lucide React | Iconografía de la interfaz. |
| Oxlint | Análisis estático y revisión del código. |
| Git y GitHub | Control de versiones y gestión del desarrollo. |

## Instalación y ejecución

### Requisitos previos

- Node.js compatible con la versión de Vite utilizada.
- npm.
- Git.
- Conexión a Internet para consultar la API externa.

### Clonar el repositorio

```bash
git clone https://github.com/ainara17/amigo-invisible-club
cd amigo-invisible-club
```

### Instalar las dependencias

```bash
npm install
```

### Ejecutar el proyecto en desarrollo

```bash
npm run dev
```

Acceder a la dirección local indicada en la terminal.

<br>

No es necesario configurar un servidor backend, una base de datos ni una API key.

## Funcionamiento de la aplicación

El flujo principal de la aplicación se divide en cuatro etapas:

### 1. Configuración del sorteo

El usuario establece un presupuesto máximo y añade los participantes, indicando sus nombres e intereses.

### 2. Generación de las asignaciones

Una vez introducidos los datos necesarios, la aplicación realiza un sorteo aleatorio en el que cada participante recibe un destinatario diferente de sí mismo.

### 3. Revelación del destinatario

Cada participante puede seleccionar su nombre y descubrir a quién debe regalar, consultar sus intereses y conocer el presupuesto disponible.

### 4. Búsqueda de regalos

Desde el resultado del sorteo, el participante puede acceder al catálogo y consultar recomendaciones personalizadas según los intereses y el presupuesto de su destinatario.

El catálogo también puede utilizarse de forma independiente, sin necesidad de realizar un sorteo.

## Páginas y rutas

La navegación se gestiona mediante React Router, utilizando rutas anidadas y un layout compartido con `Outlet`.

| Ruta | Página | Responsabilidad |
|---|---|---|
| `/` | HomePage | Presentación de la aplicación y explicación de su funcionamiento. |
| `/draw` | DrawPage | Configuración del presupuesto, participantes y generación del sorteo. |
| `/results` | ResultsPage | Consulta y revelación de los destinatarios. |
| `/products` | ProductsPage | Catálogo, filtros y recomendaciones de regalos. |

El componente `MainLayout` permite reutilizar el navbar y el footer en todas las páginas.

## Estructura del proyecto

El proyecto sigue el principio de separación de responsabilidades, diferenciando la presentación, la lógica de negocio, la gestión del estado y el acceso a los datos.

```text
amigo-invisible-club/
├── docs/
│   └── Amigo_Invisible_Club_Memoria_Tecnica.pdf
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Hero/
│   │   ├── layout/
│   │   │   ├── NavBar/
│   │   │   └── Footer/
│   │   ├── draw/
│   │   │   ├── ParticipantsForm/
│   │   │   ├── ParticipantsList/
│   │   │   └── GiftReveal/
│   │   └── products/
│   │       ├── ProductCard/
│   │       ├── ProductFilters/
│   │       └── RecipientPanel/
│   ├── context/
│   │   └── DrawContext.jsx
│   ├── hooks/
│   │   ├── useLocalStorage.js
│   │   ├── useCategories.js
│   │   ├── useProducts.js
│   │   └── useProductFilters.js
│   ├── layouts/
│   │   └── MainLayout/
│   ├── pages/
│   │   ├── HomePage/
│   │   ├── DrawPage/
│   │   ├── ResultsPage/
│   │   ├── ProductsPage/
│   │   └── index.jsx
│   ├── services/
│   │   └── productsService.js
│   ├── utils/
│   │   ├── generateDraw.js
│   │   ├── formatInterests.js
│   │   └── formatPrice.js
│   ├── styles/
│   │   ├── index.css
│   │   └── variables.css
│   ├── router.jsx
│   └── main.jsx
├── .gitignore
├── .oxlintrc.json
├── index.html
├── LICENSE
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

### Organización de responsabilidades

| Directorio | Responsabilidad |
|---|---|
| `assets` | Recursos gráficos e imágenes. |
| `components` | Componentes reutilizables de la interfaz. |
| `context` | Gestión del estado compartido. |
| `hooks` | Lógica reutilizable y gestión de estados. |
| `layouts` | Estructuras compartidas entre páginas. |
| `pages` | Composición de las diferentes vistas. |
| `services` | Comunicación con la API externa. |
| `utils` | Funciones auxiliares y lógica independiente. |
| `styles` | Variables CSS, reset y estilos generales. |
| `docs` | Documentación técnica del proyecto. |

Cada página y componente dispone de su propio directorio, agrupando su archivo JSX y su correspondiente CSS Module.

## Componentes principales

| Componente | Responsabilidad |
|---|---|
| NavBar | Gestionar la navegación principal y el comportamiento visual al hacer scroll. |
| Footer | Mostrar información del proyecto y enlaces de navegación. |
| Hero | Presentar la aplicación mediante una composición visual interactiva. |
| ParticipantsForm | Recoger y validar los datos de los participantes. |
| ParticipantsList | Mostrar y eliminar participantes. |
| GiftReveal | Mostrar el destinatario asignado y su información. |
| ProductCard | Representar la información de un producto. |
| ProductFilters | Gestionar los controles de búsqueda, filtrado y ordenación. |
| RecipientPanel | Mostrar los intereses y presupuesto del destinatario activo. |

## Aspectos técnicos destacados

### Hooks de React

| Hook | Aplicación |
|---|---|
| `useState` | Gestión de formularios, filtros y estados de interfaz. |
| `useEffect` | Peticiones a la API, persistencia de datos y gestión de eventos. |
| `useContext` | Acceso al estado compartido del sorteo. |
| `useRef` | Referencia al elemento del DOM utilizado en el efecto parallax. |

También se utilizan hooks de React Router para gestionar la navegación y consultar la ubicación actual.

### Hooks personalizados

| Hook | Responsabilidad |
|---|---|
| `useLocalStorage` | Gestionar y sincronizar estados con localStorage. |
| `useProducts` | Obtener los productos y gestionar los estados de carga y error. |
| `useCategories` | Obtener las categorías disponibles en la API. |
| `useProductFilters` | Centralizar la lógica de filtrado, ordenación y recomendaciones. |
| `useDraw` | Facilitar el acceso al estado y las operaciones del contexto del sorteo. |

El uso de hooks personalizados permite separar la lógica de los componentes visuales, facilitando la lectura y el mantenimiento del código.

### Gestión del estado compartido

Mediante Context API, `DrawContext` centraliza la información y las operaciones relacionadas con el amigo invisible:

- Presupuesto.
- Participantes e intereses.
- Asignaciones del sorteo.
- Destinatario activo.
- Creación y reinicio del sorteo.

Esto permite acceder a la información desde diferentes páginas sin tener que transmitirla manualmente a través de toda la jerarquía de componentes.

### Algoritmo del sorteo

El sorteo se realiza mediante una función independiente ubicada en `generateDraw.js`.

Para generar las asignaciones se utiliza el algoritmo de mezcla Fisher-Yates, que permite reorganizar aleatoriamente una copia del conjunto de participantes.

Posteriormente, se comprueba que ningún participante coincida consigo mismo. Si existe alguna autoasignación, el proceso se repite hasta obtener una combinación válida.

Cada participante recibe un único destinatario y cada destinatario aparece una sola vez en el resultado.

### Sistema de recomendaciones

Las recomendaciones se generan mediante un sistema de filtrado basado en reglas.

El sistema combina:

- Las categorías de interés del destinatario.
- Los intereses personalizados introducidos por el usuario.
- El presupuesto máximo establecido.

Los intereses personalizados se comparan con el nombre, la descripción, la categoría y las etiquetas de los productos.

De esta forma, el catálogo permite mostrar ideas de regalos adaptadas a la información disponible sobre el destinatario.

### Persistencia de datos

La aplicación utiliza localStorage para conservar:

- El presupuesto establecido.
- Los participantes y sus intereses.
- Las asignaciones del sorteo.
- El identificador del destinatario activo.

El hook `useLocalStorage` permite recuperar los datos al iniciar la aplicación y actualizar el almacenamiento cuando cambia el estado.

La información se conserva al recargar la página o cerrar el navegador, siempre que no se elimine el almacenamiento local.

## API externa

La aplicación utiliza DummyJSON, una API REST que proporciona datos de demostración sobre productos y categorías sin necesidad de una API key para las consultas realizadas.

- Documentación: [DummyJSON Products](https://dummyjson.com/docs/products)
- URL base: `https://dummyjson.com`

### Endpoints utilizados

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/products?limit=100` | Obtener hasta 100 productos. |
| GET | `/products/categories` | Obtener las categorías disponibles. |

Las peticiones se centralizan en `productsService.js`, separando el acceso a los datos de los componentes visuales.

Los hooks `useProducts` y `useCategories` gestionan las peticiones y sus correspondientes estados de carga y error.

Los productos, precios y valoraciones proporcionados por la API son datos de demostración y tienen una finalidad orientativa. Los precios se muestran en dólares estadounidenses (USD).

## Diseño e identidad visual

La identidad visual de Amigo Invisible Club se inspira en la estética navideña vintage, la fotografía analógica, las composiciones editoriales y la papelería tradicional.

El objetivo es transmitir una sensación cálida, nostálgica y elegante, alejándose de una estética navideña excesivamente recargada.

### Paleta de colores

| Color | HEX | Utilidad |
|---|---|---|
| Granate | `#591C20` | Identidad de marca, navbar y footer. |
| Rojo navideño | `#B52B32` | Acciones principales y elementos interactivos. |
| Verde bosque | `#193D2D` | Elementos secundarios y paneles informativos. |
| Verde oliva | `#65722A` | Acento secundario. |
| Azul vintage | `#A8BEC9` | Color complementario de la identidad visual. |
| Beige | `#DBC09A` | Bordes, separadores y detalles. |
| Crema | `#F8F3E7` | Fondo principal y textos sobre fondos oscuros. |
| Negro cálido | `#29251F` | Textos generales. |

### Tipografías

| Tipografía | Utilidad |
|---|---|
| Bodoni Moda | Títulos y encabezados de carácter editorial. |
| Pinyon Script | Elementos decorativos y detalles caligráficos. |
| DM Sans | Textos, formularios y elementos de interfaz. |

### Efectos visuales

- Efecto parallax interactivo en el Hero mediante tres capas de imágenes con diferentes intensidades de desplazamiento en función de la posición del ratón.
- Efecto glassmorphism en el navbar mediante transparencia y desenfoque del fondo.
- Banners fotográficos en las páginas interiores.
- Patrón de rayas verticales en el footer inspirado en el papel de regalo vintage.
- Favicon personalizado mediante un monograma con las iniciales de la aplicación.

### Diseño responsive y accesibilidad

La interfaz se adapta a diferentes tamaños de pantalla mediante Flexbox, CSS Grid y media queries.

También se han incorporado medidas básicas de accesibilidad, como etiquetas asociadas a los formularios, descripciones accesibles en botones con iconos y textos alternativos adecuados para las imágenes.

## Control de versiones

El desarrollo se ha organizado mediante una metodología basada en Git Flow y Conventional Commits, separando las diferentes fases del proyecto en ramas específicas.

### Ramas

| Rama | Responsabilidad |
|---|---|
| `main` | Versión estable del proyecto. |
| `develop` | Rama principal de integración y desarrollo. |
| `feature/*` | Desarrollo de funcionalidades y diseño visual. |
| `refactor/*` | Limpieza y reorganización del código. |
| `docs` | Elaboración y actualización de la documentación. |

### Tipos de commits

| Tipo | Finalidad |
|---|---|
| `feat` | Incorporación de funcionalidades. |
| `fix` | Corrección de errores. |
| `docs` | Cambios en la documentación. |
| `style` | Cambios de formato y ajustes visuales del proyecto. |
| `refactor` | Reorganización y simplificación del código. |
| `perf` | Mejoras de rendimiento. |
| `chore` | Tareas de configuración y mantenimiento. |

## Limitaciones

- Solo se puede gestionar un amigo invisible activo a la vez.
- La aplicación no dispone de un backend propio ni de una base de datos.
- No existe un sistema de registro o autenticación.
- Los datos se almacenan únicamente en el navegador.
- No existe sincronización entre dispositivos.
- La ocultación de los resultados se realiza a nivel de interfaz y no garantiza privacidad real entre participantes.
- El catálogo depende de la disponibilidad de la API externa.
- Las recomendaciones están limitadas a los productos recuperados de la API.
- Algunas categorías de interés pueden no disponer de productos dentro del conjunto de datos recuperado.
- Los intereses personalizados se comparan mediante coincidencias textuales.
- Los datos de los productos se muestran en inglés, al igual que el resto de la interfaz.
- Los productos son orientativos y no pueden comprarse desde la aplicación.

## Futuras mejoras

- Incorporar un backend y una base de datos.
- Implementar un sistema de autenticación.
- Permitir la gestión de varios sorteos simultáneos.
- Compartir sorteos mediante enlaces o códigos de invitación.
- Garantizar la privacidad de las asignaciones.
- Enviar los resultados mediante correo electrónico.
- Incorporar restricciones y exclusiones personalizadas al sorteo.
- Ampliar el sistema de recomendaciones.
- Implementar mecanismos de caché para reducir la dependencia de la API.
- Optimizar el peso de los recursos gráficos.
- Incorporar soporte multilingüe.
- Implementar pruebas automatizadas.

## Documentación

La documentación técnica amplía la información sobre la arquitectura, las decisiones de diseño, la implementación de las funcionalidades y el proceso de desarrollo.

- [Memoria técnica del proyecto](./docs/Amigo_Invisible_Club_Memoria_Tecnica.pdf)

## Autoría y licencia

**Ainara Uranga**

Proyecto individual desarrollado durante el módulo de React del bootcamp Desarrollo Full Stack con IA de The Bridge.

El proyecto se distribuye bajo la licencia MIT.

Consultar el archivo [LICENSE](./LICENSE) para más información.