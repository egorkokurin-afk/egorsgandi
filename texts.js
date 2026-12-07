document.addEventListener('DOMContentLoaded', function() {
  // Share button
  const h1 = document.querySelector('h1');
  if (h1 && !document.querySelector('.share-btn')) {
    const btn = document.createElement('button');
    btn.className = 'share-btn';
    btn.textContent = 'Поделиться';
    btn.style.cssText = `
      display: inline-block;
      margin: 0 0 20px 0;
      padding: 8px 16px;
      background: #1a1a1a;
      color: #e8e8e8;
      border: 1px solid #333;
      border-radius: 999px;
      font-size: 0.9rem;
      cursor: pointer;
      font-family: inherit;
    `;
    btn.onclick = async function() {
      const title = document.title || h1.textContent;
      const url = location.href;
      if (navigator.share) {
        try {
          await navigator.share({ title, url });
        } catch (e) {}
      } else {
        try {
          await navigator.clipboard.writeText(url);
          const old = btn.textContent;
          btn.textContent = 'Ссылка скопирована';
          setTimeout(() => btn.textContent = old, 2000);
        } catch (e) {
          prompt('Скопируйте ссылку:', url);
        }
      }
    };
    h1.parentNode.insertBefore(btn, h1.nextSibling);
  }

  // Existing "more texts" logic
  const current = location.pathname.split('/').pop();
  const container = document.querySelector('.more ul');
  if (!container) return;

  fetch('texts.json')
    .then(r => r.json())
    .then(texts => {
      container.innerHTML = '';
      texts.forEach(item => {
        if (item.url === current) return;
        const li = document.createElement('li');
        li.innerHTML = `<a href="${item.url}">${item.title}</a>`;
        container.appendChild(li);
      });
    })
    .catch(() => {});
});
