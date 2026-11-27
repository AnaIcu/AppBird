# AppBird – Aves de Guatemala

Aplicación web para móviles desarrollada con **React** que muestra una lista de aves de Guatemala, obtenida del servicio REST de [xeno-canto](https://xeno-canto.org). Cada ave se presenta con su imagen, familia, nombre, ubicación y descubridor, y permite reproducir su sonido.

## Funcionalidades

- **Pantalla de inicio:** muestra el nombre completo, el número de carnet y el botón **Cargar**.
- **Pantalla "Aves de Guatemala":** al presionar **Cargar** se consulta la API y se muestra una lista de tarjetas con:
  - Imagen (espectrograma del sonido)
  - Familia
  - Nombre
  - Ubicación
  - Descubridor
- **Reproducir sonido:** al tocar la imagen de un ave se reproduce su canto; al tocarla de nuevo se pausa. Solo suena un audio a la vez.
- Encabezado fijo, indicador de carga y mensaje de error si la API falla.
- Diseño pensado para pantallas de móvil.

## Tecnologías

- [React](https://react.dev/) (JavaScript)
- [Vite](https://vite.dev/) como herramienta de desarrollo y compilación
- ESLint para revisión del código
- API REST de xeno-canto (v3)

---

## Requisitos previos

- **Node.js** versión 20.19 o superior (se recomienda la versión LTS). Descarga: <https://nodejs.org>
- **npm** (se instala junto con Node.js)
- Una **API key de xeno-canto** (necesaria para la versión 3 de la API). Se obtiene en <https://xeno-canto.org> desde la cuenta de usuario.

Para verificar las versiones instaladas:

```bash
node -v
npm -v
```

## Guía para compilar y ejecutar

### 1. Obtener el código

Descomprime el archivo `.zip` de la entrega y abre una terminal dentro de la carpeta del proyecto (la que contiene el archivo `package.json`):

```bash
cd AppBird
```

> Si el código se recibe desde un repositorio de Git, se clona con `git clone <url-del-repositorio>` y luego se entra a la carpeta.

### 2. Instalar las dependencias

```bash
npm install
```

Esto crea la carpeta `node_modules`, que no se incluye en la entrega por su tamaño.

### 3. Configurar la API key

En la raíz del proyecto (junto a `package.json`) hay un archivo de ejemplo llamado `.env.example`. Crea una copia con el nombre `.env`:

Abre el archivo `.env` y reemplaza el texto por tu API key real, en una sola línea, sin comillas ni espacios alrededor del `=`:

```
VITE_XC_KEY=tu_api_key_aqui
```

> **Importante:** el archivo `.env` contiene datos privados y no se incluye en el repositorio. Cada persona que ejecute el proyecto debe crearlo con su propia key.

### 4. Ejecutar en modo desarrollo

```bash
npm run dev
```

La terminal mostrará una dirección similar a:

```
Local:   http://localhost:5173/
```

Abre esa dirección en el navegador. Para ver la app como en un móvil, presiona `F12` y luego `Ctrl + Shift + M` (modo dispositivo) en Chrome o Edge.

Para detener el servidor, presiona `Ctrl + C` en la terminal.

## Estructura del proyecto

```
AppBird/
├── public/
├── src/
│   ├── components/
│   │   ├── Inicio.jsx      # Pantalla de inicio (nombre, carnet, botón Cargar)
│   │   └── Lista.jsx       # Pantalla con la lista de aves y reproducción de sonido
│   ├── App.jsx             # Controla qué pantalla se muestra
│   ├── App.css             # Estilos de las pantallas
│   ├── index.css           # Estilos globales
│   └── main.jsx            # Punto de entrada de React
├── .env.example            # Plantilla de la variable de entorno
├── index.html
├── package.json
└── vite.config.js
```

---

## Servicio REST utilizado

**Endpoint:**

```
https://xeno-canto.org/api/3/recordings?query=cnt:guatemala grp:birds&key=TU_API_KEY
```

- `cnt:guatemala` filtra las grabaciones realizadas en Guatemala.
- `grp:birds` limita el resultado a aves. Sin este filtro la API también devuelve otros animales (por ejemplo, mamíferos).
- `key` es la API key personal, que la aplicación lee de la variable `VITE_XC_KEY`.

La API entrega 100 grabaciones por página; la aplicación muestra la primera página.