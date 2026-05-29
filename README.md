# 🗳️ Plataforma Electoral VotoLegal - Colombia 2026

¡Bienvenido a **VotoLegal**! Esta es una plataforma web full-stack, reactiva y de altísimo rendimiento diseñada para las elecciones presidenciales en Colombia. La plataforma cumple dos objetivos primordiales de cara al ciudadano:

1. **Pre-elecciones (Comparador de Propuestas)**: Permite contrastar los programas de gobierno de los candidatos presidenciales de forma interactiva y responsiva frente a frente, segmentados por ejes temáticos (Economía, Seguridad, Salud y Educación).
2. **Día de Elecciones (Preconteo en Tiempo Real)**: Visualización reactiva e instantánea de boletines oficiales emitidos por la Registraduría Nacional con transiciones fluidas de barras de progreso y carga optimizada en caché de lectura ultra rápida.

---

## 🛠️ Stack Tecnológico

- **Frontend**: Single Page Application (SPA) con React, TypeScript y Tailwind CSS empaquetado con Vite. Iconografía premium provista por Lucide React.
- **Backend**: Servidor Node.js de bajísima latencia estructurado con Fastify y TypeScript.
- **Base de Datos Principal**: MongoDB utilizando Mongoose como ODM.
- **Capa de Caché**: Redis para almacenamiento ultrarrápido del estado activo (con Adaptador de Fallback en memoria incorporado por si no hay servidor Redis físico local).
- **Comunicación Reactiva**: WebSockets bidireccionales con Socket.io para la distribución en vivo del preconteo sin sobrecargar la red.

---

## 📂 Arquitectura del Proyecto

El monorepo está organizado de forma modular separando la capa de backend y frontend:

```text
votolegal/
├── backend/
│   ├── src/
│   │   ├── config/             # Adaptadores de base de datos y caché (Redis)
│   │   ├── controllers/        # Controladores API y Engine de Sembrado Inicial (Candidatos)
│   │   ├── models/             # Esquemas de Mongoose y Tipos de TypeScript (Candidato, Boletin)
│   │   ├── workers/            # Ingesta reactiva y Simulador de Boletines de la Registraduría
│   │   └── server.ts           # Inicialización de Fastify, Socket.io y WebSockets
│   ├── package.json
│   ├── tsconfig.json
│   └── .env                    # Configuración de Puertos y URIs
├── frontend/
│   ├── src/
│   │   ├── assets/             # Estilos CSS globales
│   │   ├── components/         # Componentes transversales
│   │   ├── hooks/              # Hook useWebSocket reactivo y optimizado
│   │   ├── views/              # Vistas principales (ComparadorView, PreconteoView)
│   │   ├── App.tsx             # Enrutamiento y cascarón del navbar premium
│   │   └── main.tsx            # Inicialización de React en el DOM
│   ├── package.json
│   ├── tsconfig.json
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── index.html
└── README.md
```

---

## ⚡ Guía de Inicio Rápido

Sigue estos sencillos pasos para iniciar y probar la plataforma localmente:

### 1. Iniciar el Backend (Fastify Server)

1. Abre tu terminal e ingresa a la carpeta del backend:
   ```bash
   cd backend
   ```
2. Instala las dependencias:
   ```bash
   npm install
   ```
3. Inicia el servidor de desarrollo:
   ```bash
   npm run dev
   ```

> [!NOTE]  
> Al iniciar el backend, el **Engine de Sembrado** verificará automáticamente tu base de datos de MongoDB. Si la colección de candidatos está vacía, registrará perfiles presidenciales detallados de ejemplo con propuestas estructuradas y fotos premium de Unsplash. Además, si no tienes un servidor Redis corriendo, el backend pasará automáticamente al **Modo Fallback en Memoria** para que todo funcione sin fallos.

---

### 2. Iniciar el Frontend (React SPA)

1. Abre otra terminal e ingresa a la carpeta del frontend:
   ```bash
   cd frontend
   ```
2. Instala las dependencias:
   ```bash
   npm install
   ```
3. Inicia el servidor de desarrollo en Vite:
   ```bash
   npm run dev
   ```
4. Abre en tu navegador la dirección web provista (generalmente `http://localhost:3000`).

---

## 🎮 Panel de Simulación (Día de Elecciones en Acción)

Para evaluar la reactividad de los gráficos y la conexión por WebSockets de forma instantánea sin esperar intervalos de 5 minutos, hemos incorporado un **Panel del Desarrollador** en la esquina inferior de la pantalla de **Preconteo en Vivo**:

- **Botón "Emitir Siguiente Boletín"**: Hace una petición HTTP `POST` segura hacia el backend que genera dinámicamente un boletín oficial realista con un incremento orgánico de mesas y votos. El backend valida el boletín, lo almacena en caché y realiza un broadcast instantáneo por WebSockets. **Verás cómo las barras de votación en el navegador se deslizan con animaciones sumamente fluidas al instante.**
- **Botón "Reiniciar Conteo"**: Limpia los boletines históricos de tu base de datos y reinicia el preconteo desde el Boletín #1 para volver a iniciar la secuencia.

---

## 🔒 Buenas Prácticas Técnicas Implementadas

- **Tipado Estricto de TypeScript**: Todas las interfaces de la Registraduría, candidatos, boletines y sockets están completamente modeladas y validadas por el compilador.
- **Indexación y Consultas Optimizadas**: Esquemas de MongoDB equipados con índices compuestos de texto y claves únicas indexadas en el número de boletín.
- **Tolerancia a Fallos**: Fallback de caché inteligente en caso de desconexión o ausencia de Redis.
- **SEO & Semántica HTML**: Estructura nítida de encabezados, semántica HTML5 pura y metaetiquetas optimizadas de búsqueda y descripción.
