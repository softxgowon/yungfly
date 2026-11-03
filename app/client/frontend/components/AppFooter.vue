<script setup>
import AppLogo from './AppLogo.vue'
</script>

<template>
  <footer id="contacts" class="border-t-2 border-black bg-black mt-10">
    <div class="section py-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
      <div>
        <AppLogo :size="32" />
        <p class="text-sm text-ink-muted mt-4 max-w-xs">
          Туроператор нового поколения. Реестр туроператоров РФ № РТО 019284. Финансовое обеспечение ответственности — 500 000 000 ₽.
        </p>
      </div>

      <div>
        <h4 class="text-white font-semibold mb-4">Контакты</h4>
        <ul class="space-y-2 text-sm text-ink-muted">
          <li><a href="mailto:neofly@mail.ru" class="hover:text-white">neofly@mail.ru</a></li>
          <li><a href="tel:+79094855601" class="hover:text-white">+7 909 485-56-01</a></li>
          <li>г. Каспийск, ул. Ильяшенко, 2</li>
          <li>Пн-Вс, 09:00-21:00 (МСК)</li>
        </ul>
      </div>

      <div>
        <h4 class="text-white font-semibold mb-4">Компания</h4>
        <ul class="space-y-2 text-sm text-ink-muted">
          <li><a :href="withBase('/about')" class="hover:text-white">О нас</a></li>
          <li><a href="#" class="hover:text-white">Публичная оферта</a></li>
          <li><a href="#" class="hover:text-white">Политика конфиденциальности</a></li>
          <li><a href="#" class="hover:text-white">Лицензии и сертификаты</a></li>
        </ul>
      </div>

      <div>
        <h4 class="text-white font-semibold mb-4">Мы в соцсетях</h4>
        <div class="flex gap-3 mb-6">
          <a href="https://t.me/yungdamn" target="_blank" rel="noopener" aria-label="Telegram" class="w-9 h-9 rounded-full bg-white/10 border-2 border-white/25 flex items-center justify-center hover:bg-white/20">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M21 4 3 11l6 2m12-9-3 15-6-4m9-11-9 8m0 0-4 4" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </a>
          <a href="https://vk.ru/yxngdamn" target="_blank" rel="noopener" aria-label="VK" class="w-9 h-9 rounded-full bg-white/10 border-2 border-white/25 flex items-center justify-center hover:bg-white/20">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M4 4h4c.5 4 3 8 4 9V4h4v6c1-1 3-4 3.5-6h4c-.5 3-3 6-4 7 1 1 4 4 4.5 7h-4c-.5-2-2.5-4.5-4-5.5V18h-4c-4-1-7-6-8-8H4Z" stroke="#FFFFFF" stroke-width="1.2" stroke-linejoin="round"/></svg>
          </a>
          <a href="https://api.whatsapp.com/send?phone=79094855601" target="_blank" rel="noopener" aria-label="WhatsApp" class="w-9 h-9 rounded-full bg-white/10 border-2 border-white/25 flex items-center justify-center hover:bg-white/20">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Z" stroke="#FFFFFF" stroke-width="1.5"/></svg>
          </a>
        </div>
        <h4 class="text-white font-semibold mb-3 text-sm">Способы оплаты</h4>
        <div class="flex flex-wrap gap-2 text-[11px] text-ink-muted">
          <span class="badge bg-surface-2">Visa</span>
          <span class="badge bg-surface-2">Mastercard</span>
          <span class="badge bg-surface-2">МИР</span>
          <span class="badge bg-surface-2">СБП</span>
          <span class="badge bg-surface-2">Рассрочка</span>
        </div>
      </div>
    </div>

    <div class="border-t-2 border-white/15">
      <div class="section py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-ink-faint">
        <p>&copy; {{ new Date().getFullYear() }} YungFly. Все права защищены.</p>
        <p>ОГРН 1234567890123 · ИНН 0987654321</p>
      </div>
    </div>
  </footer>
</template>
