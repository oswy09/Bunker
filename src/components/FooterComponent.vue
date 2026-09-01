<template>
  <footer class="footer">
    <div class="footer-container">
      <div class="footer-content">
        <div class="footer-section">
          <h3 class="footer-title">Bunker de libros</h3>
          <p class="footer-text">Tu librería digital de confianza</p>
        </div>

        <div class="footer-section">
          <h4 class="footer-heading">Ubicación</h4>
          <p class="footer-text">Bogotá, Colombia</p>
        </div>

        <div class="footer-section">
          <h4 class="footer-heading">Contacto</h4>
          <p class="footer-text">info@bunkerdelibrosshop</p>
          <p class="footer-text">+57 316 231 7231</p>
        </div>
      </div>

      <div class="footer-bottom">
        <p class="footer-copyright">© 2025 Bunker de libros. Todos los derechos reservados.</p>
        <p class="footer-design">
          Diseñado por: <a href="https://oswalstudio.com/" target="_blank" class="footer-link">oswal.com.co</a>
        </p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
</script>

<style scoped>
.footer {
  background: var(--color-secondary);
  color: var(--color-white);
  margin-top: 80px;
  padding: 48px 0 24px;
}

.footer-container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 24px;
}

.footer-content {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 32px;
  margin-bottom: 32px;
}

.footer-section {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.footer-title {
  font-size: 24px;
  font-weight: 700;
  color: var(--color-white);
  margin-bottom: 4px;
}

.footer-heading {
  font-size: 16px;
  font-weight: 600;
  color: var(--color-white);
  margin-bottom: 4px;
}

.footer-text {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.85);
  line-height: 1.6;
}

.footer-bottom {
  border-top: 1px solid rgba(255, 255, 255, 0.15);
  padding-top: 24px;
  text-align: center;
}

.footer-copyright {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.75);
  margin-bottom: 8px;
}

.footer-design {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.65);
}

.footer-link {
  color: var(--color-white);
  text-decoration: none;
  font-weight: 500;
  transition: color 0.3s ease;
}

.footer-link:hover {
  color: #00a8b8;
  text-decoration: underline;
}

@media (max-width: 768px) {
  .footer {
    margin-top: 60px;
    padding: 32px 0 20px;
  }

  .footer-content {
    grid-template-columns: 1fr;
    gap: 24px;
    text-align: center;
  }
}
</style>
