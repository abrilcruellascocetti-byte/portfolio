# Portfolio de Celeste Citatti

Guía corta para usar y mantener tu sitio. No hace falta saber programar.

## Cómo funciona, en una línea
Todo el contenido (textos, proyectos, planes, fotos) está en un solo archivo, `content/site.json`. Lo editás desde el **panel** y, cuando guardás, el sitio se actualiza solo en uno o dos minutos.

## Entrar al panel
1. Abrí **https://app.pagescms.org** (funciona también en el celular).
2. Tocá **Sign in with GitHub** y entrá con tu cuenta de GitHub.
3. Elegí el repositorio del portfolio.
4. Entrá en **Mi portfolio**.

Solo pueden editar las personas con acceso a tu repositorio de GitHub (o sea, vos).

## Cargar un proyecto
1. En el panel, abrí **Mi portfolio → Proyectos**.
2. Tocá **Add an entry** (agregar).
3. Completá el **título**, el **tipo** (Reel, Institucional…) y el **año**.
4. En **Link del video**, pegá el link de YouTube o Vimeo.
5. Si querés, subí una **miniatura** (imagen horizontal).
6. Tocá **Save** (guardar). En uno o dos minutos aparece en el sitio.

Para reordenar, arrastrá los proyectos. Para borrar uno, usá el menú del proyecto.

**Videos:** no se suben archivos de video, solo se pegan links. Si no querés que tus videos aparezcan en búsquedas, subilos a YouTube como **"No listado"** (o en Vimeo con privacidad "Ocultar de Vimeo"). Igual se pueden ver desde tu portfolio.

## Cargar tu foto
1. En **Sobre mí → Tu foto**, tocá para subir una imagen.
2. Que sea **vertical**, en **JPG o WebP**, de **menos de 500 KB**. Si la foto pesa más, pasámela y te la achico (o usá https://squoosh.app).
3. Guardá.

## Cambiar un precio
1. Abrí **Planes**, tocá el plan.
2. Cambiá el **Precio** (escribilo como querés que se vea, por ejemplo `$ 75.000`).
3. Guardá.

> Los precios actuales ($ 60.000 y $ 150.000) son **estimados** a partir de tarifas de editores freelance en Argentina (alrededor de $ 25.000 la hora en ofertas de 2026). Revisalos y ajustalos a tu realidad.

## Secciones que se ocultan solas
- Sin proyectos: la sección **Trabajo** y su enlace del menú no aparecen.
- Sin foto: no se muestra el recuadro de la foto.
- Sin Instagram: no aparece el enlace.
- Lo mismo con cualquier lista vacía (planes, proceso, preguntas).

## Dar de baja el sitio
**Despublicarlo (sacarlo de internet):**
1. Entrá a https://dash.cloudflare.com con tu cuenta.
2. Andá a **Workers y Pages**, elegí el proyecto del portfolio.
3. **Settings → Delete project**. El link deja de funcionar.

**Borrarlo del todo:** además, en GitHub, entrá al repositorio → **Settings** → al final, **Delete this repository**. Esto no se puede deshacer.

**Quitar el panel:** en GitHub → tu foto → **Settings → Applications**, y desinstalá **Pages CMS**.

## Dominio propio (opcional, lo comprás vos)
- **.com.ar**: se registra en **NIC Argentina** (https://nic.ar) con tu CUIT/CUIL y Clave Fiscal. Cuesta unos pocos miles de pesos por año; revisá el precio vigente en su web.
- **.com**: en Cloudflare Registrar sale aprox. **USD 10 a 12 por año**.
- Para conectarlo: en Cloudflare, en tu proyecto → **Custom domains → Set up a custom domain**, y seguís los pasos. Con un .com.ar, en NIC Argentina se cambian los "servidores DNS" por los que te indique Cloudflare.

## Costos
- Hosting (Cloudflare Pages): **gratis**.
- Panel (Pages CMS, plan gratuito): **gratis**.
- GitHub: **gratis**.
- Dominio propio: solo si lo comprás (ver arriba).

## Archivos (por si alguien técnico te ayuda)
- `index.html`: diseño y estilos.
- `app.js`: arma las secciones con el contenido.
- `content/site.json`: todo el contenido.
- `img/`: fotos subidas desde el panel.
- `.pages.yml`: configuración del panel.
- `reference/index.original.html`: copia intacta del diseño aprobado.
