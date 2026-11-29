# Aplicaciones en Vivo (`apps/`)

Esta carpeta centraliza todas las aplicaciones web funcionales que se ejecutan directamente dentro de **Felimaker**.

## Estructura de carpetas

Cada aplicación debe vivir dentro de su propia subcarpeta con su punto de entrada `index.html`:

```text
apps/
├── README.md
└── liam-one-online/
    └── index.html   <-- Copia aquí el repositorio de Liam One Online
```

## Cómo agregar una nueva aplicación

1. Crea una carpeta con el nombre del proyecto en minúsculas y guiones, por ejemplo: `apps/mi-nueva-app/`.
2. Coloca allí los archivos de tu aplicación (asegurándote de que `index.html` esté en la raíz de esa carpeta, usando rutas relativas `./` para sus assets si es un sitio estático o build).
3. En `index.html` (sección `#proyectos`), agrega una tarjeta con la clase `filter-live-app` y un botón `.btn-launch-app` apuntando a `data-app-url="apps/mi-nueva-app/index.html"`.
4. Al ejecutar `npm run build`, `vite.config.js` copiará automáticamente toda la carpeta `apps/` dentro de `dist/apps/`.
