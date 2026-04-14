(function renderSite() {
  const data = window.siteData;
  if (!data) return;

  const phoneDigits = (data.contacts.phone || "").replace(/\D/g, "");

  document.getElementById("brand-name").textContent = data.brandName;
  document.getElementById("footer-name").textContent = data.brandName;
  document.getElementById("brand-description").textContent = data.description;
  document.getElementById("year").textContent = new Date().getFullYear();

  const callLink = document.getElementById("call-link");
  callLink.href = `tel:${phoneDigits}`;

  const waLink = document.getElementById("whatsapp-link");
  waLink.href = data.contacts.whatsapp;

  const instaLink = document.getElementById("instagram-link");
  instaLink.href = data.contacts.instagram;

  const grid = document.getElementById("products-grid");
  data.products.forEach((item) => {
    const card = document.createElement("article");
    card.className = "card";

    card.innerHTML = `
      <img class="card__media" src="${item.image}" alt="${item.title}" loading="lazy" />
      <div class="card__body">
        <h3>${item.title}</h3>
        <div class="type">${item.type}</div>
        <div class="price">${item.price}</div>
        <div class="desc">${item.description || ""}</div>
        ${item.video ? `<a class="video-link" href="${item.video}" target="_blank" rel="noreferrer">▶ Смотреть видео</a>` : ""}
        <div class="card__actions">
          <a class="btn btn--primary" href="https://wa.me/${phoneDigits}" target="_blank" rel="noreferrer">Заказать</a>
        </div>
      </div>
    `;

    grid.appendChild(card);
  });

  const contacts = document.getElementById("contacts");
  contacts.innerHTML = `
    <div><strong>Телефон:</strong> <a href="tel:${phoneDigits}">${data.contacts.phone}</a></div>
    <div><strong>WhatsApp:</strong> <a href="${data.contacts.whatsapp}" target="_blank" rel="noreferrer">Написать</a></div>
    <div><strong>Instagram:</strong> <a href="${data.contacts.instagram}" target="_blank" rel="noreferrer">Профиль</a></div>
    <div><strong>Telegram:</strong> <a href="${data.contacts.telegram}" target="_blank" rel="noreferrer">Написать</a></div>
    <div><strong>Адрес:</strong> ${data.contacts.address}</div>
  `;
})();
