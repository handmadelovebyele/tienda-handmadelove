/* =========================================================
   BANNERS DINÁMICOS UNIFICADOS | HANDMADE LOVE BY E.L.E
   ========================================================= */

function parsearFrontmatterBanner(texto) {
  if (!texto) return null;
  const match = texto.match(/^---([\s\S]*?)---/);
  if (!match) return null;

  const data = {};
  let claveActual = null;

  match[1].split('\n').forEach(line => {
    const lineaTrim = line.trim();
    if (!lineaTrim) return;

    const matchClave = lineaTrim.match(/^([a-zA-Z0-9_-]+)\s*:\s*(.*)$/);
    if (matchClave) {
      claveActual = matchClave[1];
      let val = matchClave[2].trim();
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.slice(1, -1);
      }
      data[claveActual] = (val === '>' || val === '|' || val === '>-' || val === '|-') ? '' : val;
    } else if (claveActual) {
      const continuacion = lineaTrim.replace(/^["']|["']$/g, '');
      data[claveActual] = data[claveActual] ? (data[claveActual] + ' ' + continuacion) : continuacion;
    }
  });

  return data;
}

async function cargarBannerDinamico() {
  const bannerEl = document.getElementById('banner-categoria');
  if (!bannerEl) return;

  const ruta = window.location.pathname.toLowerCase();
  let paginaActual = '';
  if (ruta.includes('velas')) paginaActual = 'velas';
  else if (ruta.includes('bisuteria')) paginaActual = 'bisuteria';
  else if (ruta.includes('bordado')) paginaActual = 'bordado';
  else if (ruta.includes('pintura')) paginaActual = 'pintura';
  else if (ruta.includes('crochet')) paginaActual = 'crochet';
  else if (ruta.includes('blog')) paginaActual = 'blog';

  if (!paginaActual) return;

  const cacheBuster = '?t=' + new Date().getTime();
  try {
    const res = await fetch('https://api.github.com/repos/handmadelovebyele/tienda-handmadelove/contents/contenido/banners' + cacheBuster);
    if (!res.ok) return;

    const archivos = await res.json();
    if (!Array.isArray(archivos)) return;

    const archivoBanner = archivos.find(f => f.name.toLowerCase().includes(paginaActual));
    if (!archivoBanner) return;

    const texto = await fetch(archivoBanner.download_url + cacheBuster).then(r => r.text());
    const data = parsearFrontmatterBanner(texto);
    if (!data) return;

    const tieneTexto = (data.titulo && data.titulo.trim() !== '') || (data.descripcion && data.descripcion.trim() !== '');

    if (data.imagen) {
      const imgUrl = typeof normalizarRutaImagen === 'function' ? normalizarRutaImagen(data.imagen) : data.imagen;
      bannerEl.style.background = tieneTexto
        ? `linear-gradient(rgba(0,0,0,0.38), rgba(0,0,0,0.38)), url('${imgUrl}') center/cover no-repeat`
        : `url('${imgUrl}') center/cover no-repeat`;
      if (!tieneTexto) {
        bannerEl.style.minHeight = '260px';
      }
    }

    const h1 = bannerEl.querySelector('h1');
    const p = bannerEl.querySelector('p');

    if (h1) {
      if (data.titulo && data.titulo.trim() !== '') {
        h1.textContent = data.titulo;
        h1.style.display = 'block';
      } else {
        h1.style.display = 'none';
      }
    }

    if (p) {
      if (data.descripcion && data.descripcion.trim() !== '') {
        p.textContent = data.descripcion;
        p.style.display = 'block';
      } else {
        p.style.display = 'none';
      }
    }
  } catch (err) {}
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', cargarBannerDinamico);
} else {
  cargarBannerDinamico();
}
