


const sean10 = document.getElementById("sell_help_about_section");

sean10.innerHTML = `
<div id="sell">
  <button type="button" onclick="toggleSection('sell')" class="sellBTNS" id="sellBtn">
    <i class="bi bi-arrow-bar-down"></i> sell
  </button>
  <div id="sell-container"></div>

  <button type="button" onclick="toggleSection('about')" class="sellBTNS" id="aboutBtn">
    <i class="bi bi-arrow-repeat"></i> about
  </button>
  <div id="about-container"></div>

  <button type="button" onclick="toggleSection('help')" class="sellBTNS" id="helpBtnBtn">
    <i class="bi bi-arrow-down-up"></i> help <i class="bi bi-arrow-left-right"></i>
  </button>
  <div id="help-container"></div>
  <button type="button" onclick="toggleSection('contact')" class="sellBTNS" id="contactBtn">
  <i class="bi bi-chat-dots"></i> contact
</button>
<div id="contact-container"></div>
  <!-- ============ CLOSE ALL ============ -->
<div class="closeAllBar">
  <button type="button" id="closeAllBtn" onclick="closeAllSections()">
    <i class="bi bi-x-circle"></i> close all
  </button>
</div>
<!-- ============ CLOSE ALL ============ -->
</div>
`;






  const SECTIONS = {
    sell: {
  containerId: 'sell-container',
  buttonId:    'sellBtn',
  html: `
<section class="sellSection" id="sellSectionContent">
  <button type="button" class="sectionClose" onclick="toggleSection('sell')" aria-label="Close sell section">&times;</button>

  <mark>💰 sell with Sean10.net 💰</mark>

 

  <p><strong>⚠️ Note:</strong> illegal items are not allowed — no drugs,
  no stolen goods, no counterfeits. We'll remove any listing that breaks
  these rules.</p>



  <span>📦 phones · laptops · game consoles · controllers · batteries · chargers · home &amp; personal care · automotives · used &amp;etc.... new</span>

  <p>💬 Send everything in the form and we'll list it the same day.</p>

  <a href="sellForm.html" target="_blank" rel="noopener">📝 tap here — fill the form</a>
</section>
  `
},
    
    about: {
      containerId: 'about-container',
      buttonId:    'aboutBtn',
      html: `
        <section class="sellSection" id="aboutSectionContent">
  <button type="button" class="sectionClose" onclick="toggleSection('about')" aria-label="Close about section">&times;</button>
  <mark>🌀 about Sean10.net 🌀</mark>

  <p><strong>A Ugandan marketplace built for real people.</strong>
   <p><strong>Don't run out of cash, dear brother &amp; sister.</strong>
  Don't just throw your item away when someone out there needs it eagerly.
  You have something you don't use anymore — someone else is searching for
  exactly that. Sell with us as described below, then go to the
  <strong>Sean10.net search engine</strong> to find what you're looking for.
  <em>Voice search is also allowed — and it's precise.</em></p>

  <p><strong>Got something to sell? We'll list it for you — after contacting us.</strong>
  Sean10.net is a Ugandan marketplace for electronics, gaming gear, home
  essentials, automotives, and more. Send us your item details and we
  post it for buyers to see.</p>
  <p><strong>Send us these 10 details and we'll list it charged accordingly:</strong></p>
    <h1>
    <strong>1.</strong> Your email<br>
    <strong>2.</strong> Product name — e.g. MacBook Air M1<br>
    <strong>3.</strong> Price in UGX (or "negotiable" / "soon coming")<br>
    <strong>4.</strong> Condition — New or Used<br>
    <strong>5.</strong> Category — phones, laptops, gaming, automotives, etc.<br>
    <strong>6.</strong> Availability — "1 piece available", "varieties available"<br>
    <strong>7.</strong> Photos — 2–10 clear shots, good lighting<br>
    <strong>8.</strong> Google Location — open Google Maps, search your area, tap <em>Share → Copy link</em>, and paste it here. (The exact spot where the item is — the buyer will see it on a map when we list it.)<br>
    <strong>9.</strong> Your WhatsApp number<br>
    <strong>10.</strong> Calling number
  </h1>

  <strong>sean10.com  as ADMIN</strong>.</p>

  <h1>We believe buying and selling shouldn't be complicated. No listing
  fees. No inflated prices. Everything is <strong>negotiable</strong> —
  you talk to us directly, we post  post your item  and then meet your suitable customers.</h1>
  <span>note:<h2>discussions between your custormer are directed to the contact/s you provide</h2></span>

  <strong>🌍 Based in Uganda · serving buyers &amp; sellers nationwide<br>
  🤝 Trusted by our WhatsApp &amp; Telegram community</strong>

  <span>📬 sean10.com💬<br>📨 Telegram: search: ronaldthegenius@gmail.com</span>

  <a href="https://sean10.com" target="_blank" rel="noopener">↻ vist sean10. #ecoSystem </a>
</section>
      `
    },
    help: {
      containerId: 'help-container',
      buttonId:    'helpBtnBtn',
      html: `
        <section class="sellSection" id="helpSectionContent">
  <button type="button" class="sectionClose" onclick="toggleSection('help')" aria-label="Close help section">&times;</button>
  <mark>❓ how to buy &amp; sell on Sean10.net ❓</mark>

  <p><strong>🛒 Buying is simple:</strong></p>
  <p>
    <strong>1.</strong> use voice search; just tap the microphone icon ,it will start listening >say any item/s like laptop >if you stop talking the search will start automatically<br>
     <strong>2.</strong>Browse categories or use the search bar<br>
     <strong>3.</strong>also image search soon or later<br>
    <strong>4.</strong> Tap any item to see full details &amp; price<br>
    <strong>5.</strong> Message seller on WhatsApp or via email — prices are <em>negotiable</em><br>
    <strong>6.</strong> Agree on payment &amp; pickup/delivery after you agree with seller
    <h2>remember  each item has a different seller</h2>
  </p>

  <p><strong>💸 Payment &amp; delivery:</strong></p>
  <p>
    sellers accept <strong>Mobile Money (MTN &amp; Airtel)</strong> and cash on
    local pickup. For delivery, any seller arranges it based on your location —
    just ask when you message us.
  </p>

  <p><strong>📦 Selling your item:</strong></p>
  <p>
    Send us photos, a short description, and your asking price on
    WhatsApp. We list it on the site for free and pass buyers to you.
  </p>

  <span>📖 popular questions: Are prices negotiable? · Do you deliver? · Can I return an item? · How do evisas work?</span>

  <p>Still stuck? WhatsApp us directly — we reply fast.</p>

  <a href="https://wa.me/256750812318" target="_blank" rel="noopener">💬 chat on WhatsApp</a>
</section>
      `
    },
contact: {
  containerId: 'contact-container',
  buttonId:    'contactBtn',
  html: `
    <section class="sellSection" id="contactSectionContent">
      <button type="button" class="sectionClose" onclick="toggleSection('contact')" aria-label="Close contact section">&times;</button>
      <mark>📞 get in touch 📞</mark>

      <p><strong>We reply fast — pick whichever channel you prefer.</strong></p>

      <p style="display:flex; flex-wrap:wrap; gap:10px; margin-top:1rem;">
        <a href="mailto:ronaldthegenius@gmail.com" class="contactChip">
          <i class="bi bi-envelope-fill"></i> Gmail
        </a>
        <a href="mailto:jjembaronald@outlook.com" class="contactChip">
          <i class="bi bi-envelope-at-fill"></i> Outlook 
        </a>
        <a href="mailto:ronaldthegenius@icloud.com" class="contactChip">
          <i class="bi bi-apple"></i> iCloud
        </a>
        <a href="https://wa.me/256750812318" target="_blank" rel="noopener" class="contactChip contactChip--wa">
          <i class="bi bi-whatsapp"></i> WhatsApp
        </a>
        <a href="https://vk.ru/im?sel=383532823" target="_blank" rel="noopener" class="contactChip contactChip--vk">
          <i class="bi bi-person-badge"></i> VK
        </a>
        <a href="https://t.me/ronaldthegenius@gmail.com" target="_blank" rel="noopener" class="contactChip contactChip--te">
          <i class="bi bi-person-badge"></i> telegram
        </a>
      </p>

  

      <span>🕒 open daily · 8:00 AM – 10:00 PM (EAT) · replies usually within minutes</span>

      <a href="https://wa.me/256750812318" target="_blank" rel="noopener">💬 message us on WhatsApp</a>
    </section>
  `
},
       
  };

  

  /* ==================================================================
     TOGGLE
     ================================================================== */
  function toggleSection(key) {
    const cfg = SECTIONS[key];
    if (!cfg) { console.error('Unknown section:', key); return; }

    const container = document.getElementById(cfg.containerId);
    const button    = document.getElementById(cfg.buttonId);
    if (!container || !button) {
      console.error('Missing element for section:', key);
      return;
    }

    const isOpen = container.innerHTML.trim() !== '';

    if (isOpen) {
      closeSection(key);
    } else {
      container.innerHTML = cfg.html;
      button.classList.add('active');
      const newSection = container.querySelector('.sellSection');
      if (newSection) newSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    updateCloseAllVisibility();
  }

  function closeSection(key) {
    const cfg = SECTIONS[key];
    if (!cfg) return;
    const container = document.getElementById(cfg.containerId);
    const button    = document.getElementById(cfg.buttonId);
    if (container) container.innerHTML = '';
    if (button)    button.classList.remove('active');
    updateCloseAllVisibility();
  }

  function closeAllSections() {
    Object.keys(SECTIONS).forEach(closeSection);
  }

  /* ==================================================================
     CLOSE-ALL VISIBILITY
     ================================================================== */
  function updateCloseAllVisibility() {
    const bar = document.getElementById('closeAllBtn');
    if (!bar) { console.warn('[closeAll] button not found'); return; }

    const anyOpen = Object.values(SECTIONS).some(cfg => {
      const c = document.getElementById(cfg.containerId);
      return c && c.innerHTML.trim() !== '';
    });

    bar.style.display = anyOpen ? 'inline-flex' : 'none';
  }

  /* ==================================================================
     Init
     ================================================================== */
  window.addEventListener('DOMContentLoaded', updateCloseAllVisibility);


 

