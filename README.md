# Página Personal · Analista Grupo LuanBeer

Página estática de accesos rápidos publicada con GitHub Pages. Los archivos visibles están en la raíz del repositorio. No requiere dependencias ni proceso de compilación.

## Modificar los accesos

Editá `links.js`. Dentro de cada categoría, cambiá `name`, `description`, `url` o `icon` del acceso correspondiente. Conservá las comillas y las comas. Para agregar un botón, copiá un objeto del arreglo `links` y editá sus campos. La descripción sigue siendo parte del buscador aunque no se muestre bajo el nombre.

Los iconos son SVG de Lucide. El campo `icon` usa un nombre del catálogo local de `icons.js`, por ejemplo `calendar-days`, `users`, `route`, `layout-dashboard`, `ticket`, `sheet` o `file-pen-line`. Si el nombre no está disponible, se muestra una flecha vectorial. No hace falta modificar otro archivo para agregar un enlace. Todos los botones comparten el mismo estilo en reposo; no existe un estado destacado predeterminado.

## Publicar cambios

Guardá `links.js` en la rama `main` con un commit. GitHub Pages publica la carpeta raíz de esa rama. Esperá a que termine el deployment en **Settings → Pages** o **Actions** y recargá la página. No hace falta modificar `index.html` para actualizar un enlace.

Los enlaces del HTML a CSS, JavaScript y favicon son relativos, por lo que funcionan desde la ruta `/Analista/`. El archivo `.nojekyll` evita procesamientos innecesarios de GitHub Pages.

## Recursos locales

Los iconos de Lucide y las tipografías Inter y Barlow Condensed se sirven desde este proyecto, sin depender de una CDN. Sus licencias están en `assets/LUCIDE-LICENSE`, `assets/INTER-LICENSE.txt` y `assets/BARLOW-LICENSE.txt`. El diseño editorial utiliza negro, grafito y blanco con acentos rojos, categorías numeradas y una textura SVG monocromática local. Conserva una única columna y respeta la preferencia de movimiento reducido del dispositivo.
