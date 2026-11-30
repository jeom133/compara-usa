# ComparaUSA

Comparador en español de productos y ofertas de comercios de Estados Unidos.

## Funciones
- Búsqueda desde una sola página y resultados unificados.
- Tarjetas de producto con imagen, nombre, comercio, precio, entrega, calificación y enlace de oferta cuando la fuente los proporciona.
- Comparador manual de precio + envío como respaldo.
- No inventa precios ni ofertas.

## Activar precios automáticos
La interfaz está preparada para consultar un backend Cloudflare Worker. El Worker consulta Google Shopping mediante SerpApi y mantiene la clave privada fuera del navegador.

1. Crear cuenta en Cloudflare y abrir Workers & Pages.
2. Desplegar este repositorio como Worker usando Wrangler, o crear un Worker llamado `compara-usa-api` y pegar el contenido de `worker.js`.
3. En Settings > Variables and Secrets del Worker, añadir el secreto `SERPAPI_KEY` con la clave privada de SerpApi.
4. Desplegar el Worker y copiar su URL pública.
5. En `index.html`, cambiar `API_URL` por esa URL y publicar el cambio.

Comandos Wrangler desde un entorno autenticado:
```bash
npx wrangler deploy
npx wrangler secret put SERPAPI_KEY
```

SerpApi anuncia un plan gratuito de 250 búsquedas mensuales; consulta sus condiciones y límites vigentes. Google Shopping no garantiza que todas las tiendas aparezcan en cada búsqueda. Precios, envío y existencias pueden cambiar.

## Estado de publicación
La página se publica automáticamente desde la rama `main` mediante GitHub Actions. Si una publicación falla, revisa la ejecución más reciente antes de probar cambios en el navegador.

## Seguridad y precisión
- Nunca colocar la clave `SERPAPI_KEY` en el HTML, repositorio ni mensajes.
- Confirmar vendedor, modelo, condición, envío, impuestos y disponibilidad en el comercio antes de comprar.
- La cobertura depende de los resultados devueltos por la fuente y de los permisos de cada comercio.
- GitHub Pages es alojamiento estático; la clave se mantiene en el Worker, no en el navegador.
