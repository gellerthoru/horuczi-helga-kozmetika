async function initSite() {
  try {
    const res = await fetch("data/studio.json", { cache: "no-store" });
    if (!res.ok) return;
    const data = await res.json();

    const s = data.studio;
    document.getElementById("studio-name").textContent = s.name;
    document.getElementById("studio-address").textContent = s.address.replace(", ", " · ");
    document.getElementById("studio-intro").textContent = s.intro;
    document.getElementById("studio-hours").textContent = s.openingHours;

    const btnPhone = document.getElementById("btn-phone");
    btnPhone.href = `tel:${s.phone}`;
    btnPhone.textContent = `Hívás: ${s.phoneDisplay}`;

    const footerPhone = document.getElementById("footer-phone");
    if (footerPhone) {
      footerPhone.href = `tel:${s.phone}`;
      footerPhone.textContent = s.phoneDisplay;
    }

    const footerAddr = document.getElementById("footer-address");
    if (footerAddr) {
      footerAddr.innerHTML = `<strong>${s.name}</strong><br />${s.address} · ${s.openingHours}`;
    }

    document.getElementById("btn-fb").href = s.facebook;
    document.getElementById("link-ig").href = s.instagram;

    const emailEl = document.getElementById("link-email");
    emailEl.href = `mailto:${s.email}`;
    emailEl.textContent = s.email;

    const container = document.getElementById("services-container");
    container.innerHTML = "";

    for (const cat of data.serviceCategories) {
      const card = document.createElement("article");
      card.className = "card";

      const h3 = document.createElement("h3");
      h3.textContent = cat.title;
      card.appendChild(h3);

      const ul = document.createElement("ul");
      ul.className = "service-list";

      for (const item of cat.items) {
        const li = document.createElement("li");
        li.className = "service-row";

        const left = document.createElement("div");
        const nameDiv = document.createElement("div");
        nameDiv.className = "service-name";
        nameDiv.textContent = item.name;
        left.appendChild(nameDiv);

        if (item.details) {
          const detDiv = document.createElement("div");
          detDiv.className = "service-details";
          detDiv.textContent = item.details;
          left.appendChild(detDiv);
        }

        const priceDiv = document.createElement("div");
        priceDiv.className = "service-price";
        priceDiv.textContent = item.price;

        li.append(left, priceDiv);
        ul.appendChild(li);
      }

      card.appendChild(ul);
      container.appendChild(card);
    }
  } catch (err) {
    console.error("Nem sikerült betölteni a data/studio.json fájlt:", err);
  }
}

initSite();