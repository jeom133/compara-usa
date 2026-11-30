# ComparaUSA

Sitio web en español para buscar productos en diez comercios de Estados Unidos.

## Funciones actuales
- Interfaz adaptable a móviles y escritorio.
- Búsqueda que abre resultados en Amazon, Walmart, Best Buy, Target, Costco, Sam's Club, Home Depot, Lowe's, B&H Photo y Newegg.
- Comparador manual: permite registrar precio y envío verificados por el usuario, ordenar por total y quitar registros.
- Los importes manuales se guardan localmente en el navegador.
- No se muestran precios de ejemplo ni ofertas inventadas.

## Estado de los precios automáticos
La comparación automática entre tiendas todavía requiere credenciales y/o aprobación de proveedores de datos. GitHub Pages es alojamiento estático y no debe contener claves secretas. No se debe consultar ni extraer datos de tiendas mediante métodos que incumplan sus condiciones.

## Publicación
El workflow `.github/workflows/pages.yml` publica el sitio en GitHub Pages al hacer push a `main`.

## Próximos pasos
1. Obtener acceso autorizado a una fuente de catálogo/precios (por ejemplo, una API con plan gratuito o prueba).
2. Crear un backend seguro para guardar las claves fuera del navegador.
3. Normalizar productos por UPC/GTIN o número de modelo y mostrar precio, envío, disponibilidad, tienda, vendedor y hora de actualización.
4. Incorporar tiendas adicionales cuando se apruebe el acceso.
