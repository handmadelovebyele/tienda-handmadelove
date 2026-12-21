/* =========================================================
   FOOTER UNIFICADO | HANDMADE LOVE BY E.L.E & EMOCION-ARTE
   ========================================================= */

function renderFooterGlobal() {
  const contenedor = document.getElementById('footer-global');
  if (!contenedor) return;

  contenedor.innerHTML = `
    <footer class="main-footer">
      <div class="footer-container">
        <div class="footer-col">
          <h4>Handmade Love by E.L.E</h4>
          <p class="footer-desc">
            Creaciones artesanales hechas con el corazón y talleres presenciales EMOCION-ARTE en Samborondón.
          </p>
        </div>
        <div class="footer-col">
          <h4>CATEGORÍAS</h4>
          <ul class="footer-links">
            <li><a href="velas.html">Velas</a></li>
            <li><a href="bisuteria.html">Bisutería</a></li>
            <li><a href="bordado.html">Bordado</a></li>
            <li><a href="pintura.html">Pintura</a></li>
            <li><a href="crochet.html">Crochet</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>TALLERES</h4>
          <ul class="footer-links">
            <li><a href="index.html#talleres">Almax Center, Samborondón</a></li>
            <li><a href="index.html#talleres">Experiencias EMOCION-ARTE</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>SÍGUENOS Y CONTACTO</h4>
          <p style="color: #B5ACA0; font-size: 0.85rem; margin-bottom: 6px;">
            Encuentra inspiración y novedades:
          </p>
          <p style="margin-bottom: 10px;">
            <a href="mailto:handmadelovebyele@gmail.com" style="color: #FAF7F2; text-decoration: underline; font-size: 0.86rem; font-weight: 500;">
              ✉️ handmadelovebyele@gmail.com
            </a>
          </p>
          <a href="https://instagram.com/handmadelovebyele" target="_blank" rel="noopener noreferrer" class="btn-footer-social btn-instagram-footer" style="display: inline-flex; align-items: center; justify-content: center; gap: 8px; background: linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%); color: #fff; padding: 10px 18px; border-radius: 30px; font-weight: 600; text-decoration: none; font-size: 0.88rem; margin-bottom: 8px; max-width: 250px;">
            <span>📷 @handmadelovebyele</span>
          </a>
          <a href="https://wa.me/593980526007?text=Hola%20Handmade%20Love!%20Quisiera%20hacer%20una%20consulta" target="_blank" rel="noopener noreferrer" class="btn-footer-social btn-wa-footer" style="display: inline-flex; align-items: center; justify-content: center; gap: 8px; background: #25D366; color: #fff; padding: 10px 18px; border-radius: 30px; font-weight: 600; text-decoration: none; font-size: 0.88rem; max-width: 250px;">
            <span>💬 WhatsApp de Atención</span>
          </a>
        </div>
      </div>
      <div class="footer-bottom">
        © 2026 Handmade Love by E.L.E & EMOCION-ARTE. Todos los derechos reservados.
      </div>
    </footer>
  `;
}

document.addEventListener('DOMContentLoaded', () => {
  renderFooterGlobal();
});
