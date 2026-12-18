/* ===================================================================
   BARUCH · Benedito Amaral — i18n (PT · EN · ES)
   O português é o idioma-base, embutido diretamente no HTML.
   Este arquivo contém apenas as traduções para inglês e espanhol,
   além do motor que troca o conteúdo da página sem recarregar.
   =================================================================== */

(function () {
  "use strict";

  var STORAGE_KEY = "baruch-lang";
  var DEFAULT_LANG = "pt";

  var translations = {
    en: {
      "meta.title": "Benedito \u201cBaruch\u201d Amaral | REALTOR\u00AE \u00B7 RE/MAX REX",
      "meta.description": "Benedito Baruch Amaral, REALTOR\u00AE affiliated with RE/MAX REX, serving buyers, sellers and investors in South Florida in Portuguese, English and Spanish.",
      "topbar.realtor": "REALTOR\u00AE affiliated with RE/MAX REX",
      "nav.about": "About",
      "nav.services": "Services",
      "nav.listings": "Listings",
      "nav.why": "Why RE/MAX",
      "nav.testimonials": "Testimonials",
      "nav.contact": "Contact",
      "nav.cta": "Talk to Benedito",
      "hero.eyebrow": "Benedito \u201cBaruch\u201d Amaral \u00B7 REALTOR\u00AE \u00B7 RE/MAX REX",
      "hero.title": "A long-term view for your next address in Florida.",
      "hero.subtitle": "Buying, selling and investing in real estate, handled with clarity, discretion and method \u2014 in Portuguese, English or Spanish.",
      "hero.cta1": "View listings",
      "hero.cta2": "Schedule a call",
      "hero.stat1": "years of experience",
      "hero.stat2": "languages spoken",
      "hero.stat3": "families served",
      "about.eyebrow": "About",
      "about.title": "Two names, one commitment: handling every decision as if it were our own.",
      "about.body": "Benedito \u201cBaruch\u201d Amaral is a REALTOR\u00AE affiliated with RE/MAX REX, serving buyers, sellers and investors across South Florida. [Add Benedito\u2019s background, specialties and differentiators here \u2014 education, years in the market, communities served.]",
      "about.photoNote": "[replace with a professional photo of Benedito Amaral]",
      "about.badge.realtor.label": "REALTOR\u00AE",
      "about.badge.realtor.value": "Affiliated with RE/MAX REX",
      "about.badge.license.label": "FL License",
      "about.badge.license.value": "[FREC license #]",
      "about.badge.languages.label": "Languages",
      "about.badge.languages.value": "Portuguese \u00B7 English \u00B7 Spanish",
      "about.badge.areas.label": "Areas served",
      "about.badge.areas.value": "Boynton Beach and South Florida",
      "values.v1.title": "Authority",
      "values.v1.body": "Confident guidance through every stage, from offer to closing, with clear language about risks and timelines.",
      "values.v2.title": "Trust",
      "values.v2.body": "Long-term relationships with clients and with the RE/MAX network, built on transparency in every negotiation.",
      "values.v3.title": "Excellence",
      "values.v3.body": "Attention to the details that matter: market analysis, documentation and after-sale follow-up.",
      "values.v4.title": "Global outlook",
      "values.v4.body": "Multilingual service for families and investors arriving in South Florida from anywhere in the world.",
      "services.eyebrow": "Services",
      "services.title": "How I can help you.",
      "services.s1.title": "Buying a home",
      "services.s1.body": "A search guided by real criteria, comparative market analysis, and support through every showing and offer.",
      "services.s2.title": "Selling a home",
      "services.s2.body": "Market valuation, positioning strategy and exposure through the RE/MAX network and the local MLS.",
      "services.s3.title": "Investing in Florida",
      "services.s3.body": "Market insight for international investors, including initial guidance on purchases by non-residents.",
      "services.s4.title": "Relocation",
      "services.s4.body": "Support for Brazilian and Latin American families relocating to South Florida.",
      "listings.eyebrow": "Listings",
      "listings.title": "Featured selection.",
      "listings.subtitle": "[Replace with Benedito Amaral\u2019s active listings or the RE/MAX REX IDX/MLS feed.]",
      "listings.photoPlaceholder": "Property photo",
      "listings.tag": "Featured",
      "listings.beds": "beds",
      "listings.baths": "baths",
      "listings.disclaimer": "Property information is illustrative only. MLS/IDX data must be connected before publishing, with the credits and disclosures required by the local REALTOR\u00AE association.",
      "why.eyebrow": "The network behind the service",
      "why.title": "Why RE/MAX.",
      "why.body": "Benedito works as a REALTOR\u00AE affiliated with RE/MAX REX. Each RE/MAX office is independently owned and operated, yet shares an international network of agents, marketing tools and standards of practice that extend the reach of every listing and every search.",
      "why.b1": "International network of affiliated agents and offices.",
      "why.b2": "Expanded exposure for listings through the RE/MAX brand.",
      "why.b3": "Backed by the RE/MAX REX office in Boynton Beach, FL.",
      "why.b4": "Each Office Independently Owned and Operated.",
      "testimonials.eyebrow": "Testimonials",
      "testimonials.title": "Clients who already decided with Benedito.",
      "testimonials.t1.quote": "\u201c[Add a real client testimonial about their buying or selling experience.]\u201d",
      "testimonials.t2.quote": "\u201c[Add a real client testimonial about relocating to Florida.]\u201d",
      "testimonials.t3.quote": "\u201c[Add a real investor testimonial about returns and follow-up received.]\u201d",
      "process.eyebrow": "How it works",
      "process.title": "A clear process, from start to closing.",
      "process.p1.title": "Initial conversation",
      "process.p1.body": "Understanding goals, budget and timeline \u2014 in person, by phone or video.",
      "process.p2.title": "Strategy",
      "process.p2.body": "Property selection or marketing plan, backed by comparative market analysis.",
      "process.p3.title": "Showings and offer",
      "process.p3.body": "Support through showings, negotiation and preparing the necessary paperwork.",
      "process.p4.title": "Closing",
      "process.p4.body": "Guidance all the way to signing, plus advice on next steps.",
      "contact.eyebrow": "Contact",
      "contact.title": "Let\u2019s talk about your next move.",
      "contact.subtitle": "Service available in Portuguese, English and Spanish.",
      "contact.phoneLabel": "Phone / WhatsApp",
      "contact.emailLabel": "Email",
      "contact.officeLabel": "Office",
      "contact.siteLabel": "Office website",
      "contact.form.name": "Name",
      "contact.form.email": "Email",
      "contact.form.phone": "Phone",
      "contact.form.message": "Message",
      "contact.form.submit": "Send message",
      "contact.form.note": "[Connect this form to an email delivery service, such as Formspree, or your own backend, before publishing.]",
      "footer.tagline": "BARUCH is the personal brand of Benedito Amaral, REALTOR\u00AE affiliated with RE/MAX REX. It is not an independent brokerage.",
      "footer.independent": "Each Office Independently Owned and Operated.",
      "footer.realtor": "REALTOR\u00AE",
      "footer.eho": "Equal Housing Opportunity",
      "footer.license": "FL License # [add number]",
      "footer.rights": "All rights reserved."
    },

    es: {
      "meta.title": "Benedito \u201cBaruch\u201d Amaral | REALTOR\u00AE \u00B7 RE/MAX REX",
      "meta.description": "Benedito Baruch Amaral, REALTOR\u00AE afiliado a RE/MAX REX, atendiendo a compradores, vendedores e inversionistas en el sur de Florida en portugu\u00E9s, ingl\u00E9s y espa\u00F1ol.",
      "topbar.realtor": "REALTOR\u00AE afiliado a RE/MAX REX",
      "nav.about": "Sobre m\u00ED",
      "nav.services": "Servicios",
      "nav.listings": "Propiedades",
      "nav.why": "Por qu\u00E9 RE/MAX",
      "nav.testimonials": "Testimonios",
      "nav.contact": "Contacto",
      "nav.cta": "Hablar con Benedito",
      "hero.eyebrow": "Benedito \u201cBaruch\u201d Amaral \u00B7 REALTOR\u00AE \u00B7 RE/MAX REX",
      "hero.title": "Una visi\u00F3n a largo plazo para tu pr\u00F3xima direcci\u00F3n en Florida.",
      "hero.subtitle": "Compra, venta e inversi\u00F3n inmobiliaria, gestionadas con claridad, discreci\u00F3n y m\u00E9todo \u2014 en portugu\u00E9s, ingl\u00E9s o espa\u00F1ol.",
      "hero.cta1": "Ver propiedades",
      "hero.cta2": "Agendar una llamada",
      "hero.stat1": "a\u00F1os de experiencia",
      "hero.stat2": "idiomas de atenci\u00F3n",
      "hero.stat3": "familias atendidas",
      "about.eyebrow": "Sobre m\u00ED",
      "about.title": "Dos nombres, un mismo compromiso: cuidar cada decisi\u00F3n como propia.",
      "about.body": "Benedito \u201cBaruch\u201d Amaral es REALTOR\u00AE afiliado a RE/MAX REX, y atiende a compradores, vendedores e inversionistas en el sur de Florida. [Agregar aqu\u00ED la trayectoria, especialidades y diferenciales de Benedito \u2014 formaci\u00F3n, a\u00F1os en el mercado, comunidades atendidas.]",
      "about.photoNote": "[sustituir por una fotograf\u00EDa profesional de Benedito Amaral]",
      "about.badge.realtor.label": "REALTOR\u00AE",
      "about.badge.realtor.value": "Afiliado a RE/MAX REX",
      "about.badge.license.label": "Licencia de FL",
      "about.badge.license.value": "[N.\u00BA de licencia FREC]",
      "about.badge.languages.label": "Idiomas",
      "about.badge.languages.value": "Portugu\u00E9s \u00B7 Ingl\u00E9s \u00B7 Espa\u00F1ol",
      "about.badge.areas.label": "\u00C1reas atendidas",
      "about.badge.areas.value": "Boynton Beach y el sur de Florida",
      "values.v1.title": "Autoridad",
      "values.v1.body": "Conducci\u00F3n segura en cada etapa, desde la oferta hasta el cierre, con un lenguaje claro sobre riesgos y plazos.",
      "values.v2.title": "Confianza",
      "values.v2.body": "Relaciones a largo plazo con los clientes y con la red RE/MAX, sostenidas por la transparencia en cada negociaci\u00F3n.",
      "values.v3.title": "Excelencia",
      "values.v3.body": "Atenci\u00F3n a los detalles que marcan la diferencia: an\u00E1lisis de mercado, documentaci\u00F3n y seguimiento postventa.",
      "values.v4.title": "Visi\u00F3n global",
      "values.v4.body": "Atenci\u00F3n multiling\u00FCe para familias e inversionistas que llegan al sur de Florida desde cualquier parte del mundo.",
      "services.eyebrow": "Servicios",
      "services.title": "C\u00F3mo puedo ayudarte.",
      "services.s1.title": "Comprar una propiedad",
      "services.s1.body": "B\u00FAsqueda guiada por criterios reales, an\u00E1lisis comparativo de precios y acompa\u00F1amiento en cada visita y oferta.",
      "services.s2.title": "Vender una propiedad",
      "services.s2.body": "Valoraci\u00F3n de mercado, estrategia de posicionamiento y difusi\u00F3n a trav\u00E9s de la red RE/MAX y del MLS local.",
      "services.s3.title": "Invertir en Florida",
      "services.s3.body": "Lectura de mercado para inversionistas internacionales, con orientaci\u00F3n inicial sobre la compra por no residentes.",
      "services.s4.title": "Reubicaci\u00F3n (Relocation)",
      "services.s4.body": "Apoyo a familias brasile\u00F1as y latinoamericanas en su proceso de mudanza al sur de Florida.",
      "listings.eyebrow": "Propiedades",
      "listings.title": "Selecci\u00F3n destacada.",
      "listings.subtitle": "[Sustituir por las propiedades activas de Benedito Amaral o por el feed de IDX/MLS de RE/MAX REX.]",
      "listings.photoPlaceholder": "Foto de la propiedad",
      "listings.tag": "Destacado",
      "listings.beds": "habitaciones",
      "listings.baths": "ba\u00F1os",
      "listings.disclaimer": "La informaci\u00F3n de las propiedades es meramente ilustrativa. Los datos de MLS/IDX deben conectarse antes de publicar, con los cr\u00E9ditos y avisos exigidos por la asociaci\u00F3n local de REALTORS\u00AE.",
      "why.eyebrow": "La red detr\u00E1s del servicio",
      "why.title": "Por qu\u00E9 RE/MAX.",
      "why.body": "Benedito act\u00FAa como REALTOR\u00AE afiliado a RE/MAX REX. Cada oficina RE/MAX es independiente y de operaci\u00F3n aut\u00F3noma, pero comparte una red internacional de agentes, herramientas de marketing y est\u00E1ndares de trabajo que amplifican el alcance de cada propiedad y de cada b\u00FAsqueda.",
      "why.b1": "Red internacional de agentes y oficinas afiliadas.",
      "why.b2": "Mayor difusi\u00F3n de las propiedades a trav\u00E9s de la marca RE/MAX.",
      "why.b3": "Respaldo de la oficina RE/MAX REX en Boynton Beach, FL.",
      "why.b4": "Each Office Independently Owned and Operated.",
      "testimonials.eyebrow": "Testimonios",
      "testimonials.title": "Quienes ya decidieron junto a Benedito.",
      "testimonials.t1.quote": "\u201c[Agregar un testimonio real de cliente sobre su experiencia de compra o venta.]\u201d",
      "testimonials.t2.quote": "\u201c[Agregar un testimonio real de cliente sobre el proceso de reubicaci\u00F3n a Florida.]\u201d",
      "testimonials.t3.quote": "\u201c[Agregar un testimonio real de inversionista sobre el retorno y seguimiento recibido.]\u201d",
      "process.eyebrow": "C\u00F3mo funciona",
      "process.title": "Un proceso claro, de principio a cierre.",
      "process.p1.title": "Conversaci\u00F3n inicial",
      "process.p1.body": "Entender el objetivo, el presupuesto y el plazo \u2014 en persona, por tel\u00E9fono o videollamada.",
      "process.p2.title": "Estrategia",
      "process.p2.body": "Selecci\u00F3n de propiedades o plan de difusi\u00F3n, con an\u00E1lisis comparativo de mercado.",
      "process.p3.title": "Visitas y oferta",
      "process.p3.body": "Acompa\u00F1amiento en visitas, negociaci\u00F3n y preparaci\u00F3n de la documentaci\u00F3n necesaria.",
      "process.p4.title": "Cierre",
      "process.p4.body": "Gu\u00EDa hasta la firma final, con orientaci\u00F3n sobre los pr\u00F3ximos pasos.",
      "contact.eyebrow": "Contacto",
      "contact.title": "Hablemos sobre tu pr\u00F3ximo paso.",
      "contact.subtitle": "Atenci\u00F3n en portugu\u00E9s, ingl\u00E9s y espa\u00F1ol.",
      "contact.phoneLabel": "Tel\u00E9fono / WhatsApp",
      "contact.emailLabel": "Correo electr\u00F3nico",
      "contact.officeLabel": "Oficina",
      "contact.siteLabel": "Sitio de la oficina",
      "contact.form.name": "Nombre",
      "contact.form.email": "Correo electr\u00F3nico",
      "contact.form.phone": "Tel\u00E9fono",
      "contact.form.message": "Mensaje",
      "contact.form.submit": "Enviar mensaje",
      "contact.form.note": "[Conectar este formulario a un servicio de env\u00EDo de correo, como Formspree, o a tu propio backend, antes de publicar.]",
      "footer.tagline": "BARUCH es la marca personal de Benedito Amaral, REALTOR\u00AE afiliado a RE/MAX REX. No constituye una inmobiliaria independiente.",
      "footer.independent": "Each Office Independently Owned and Operated.",
      "footer.realtor": "REALTOR\u00AE",
      "footer.eho": "Equal Housing Opportunity",
      "footer.license": "Licencia de FL n.\u00BA [agregar n\u00FAmero]",
      "footer.rights": "Todos los derechos reservados."
    }
  };

  var originalContent = {};
  var originalAttrs = {};

  function captureOriginal() {
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (!(key in originalContent)) originalContent[key] = [];
      originalContent[key].push({ el: el, html: el.innerHTML });
    });
    document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      var attr = el.getAttribute("data-i18n-attr");
      if (!(key in originalAttrs)) originalAttrs[key] = [];
      originalAttrs[key].push({ el: el, attr: attr, value: el.getAttribute(attr) });
    });
  }

  function applyLang(lang) {
    var dict = translations[lang];

    Object.keys(originalContent).forEach(function (key) {
      originalContent[key].forEach(function (entry) {
        var value = dict && dict[key] ? dict[key] : entry.html;
        entry.el.innerHTML = lang === DEFAULT_LANG ? entry.html : value;
      });
    });

    Object.keys(originalAttrs).forEach(function (key) {
      originalAttrs[key].forEach(function (entry) {
        var value = dict && dict[key] ? dict[key] : entry.value;
        entry.el.setAttribute(entry.attr, lang === DEFAULT_LANG ? entry.value : value);
      });
    });

    document.documentElement.lang = lang === "pt" ? "pt-BR" : lang === "es" ? "es" : "en";

    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-lang") === lang);
    });

    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* storage indisponível */ }
  }

  function init() {
    captureOriginal();

    var saved = DEFAULT_LANG;
    try {
      saved = localStorage.getItem(STORAGE_KEY) || DEFAULT_LANG;
    } catch (e) { /* storage indisponível */ }

    if (saved !== DEFAULT_LANG) applyLang(saved);

    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyLang(btn.getAttribute("data-lang"));
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
