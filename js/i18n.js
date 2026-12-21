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

  var WHATSAPP_NUMBER = "5511971091775";
  var whatsappMessages = {
    pt: "Olá, Benedito! Vim pelo site BARUCH e gostaria de falar sobre um imóvel.",
    en: "Hello, Benedito! I came from the BARUCH website and would like to talk about a property.",
    es: "¡Hola, Benedito! Vengo del sitio BARUCH y me gustaría hablar sobre una propiedad."
  };

  function updateWhatsAppLinks(lang) {
    var message = whatsappMessages[lang] || whatsappMessages[DEFAULT_LANG];
    var href = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);
    document.querySelectorAll(".js-whatsapp").forEach(function (el) {
      el.setAttribute("href", href);
    });
  }

  var translations = {
    en: {
      "meta.title": "Benedito \u201cBaruch\u201d Amaral | Real Estate Agent \u00B7 RE/MAX®",
      "meta.description": "Benedito Baruch Amaral, Real Estate Agent affiliated with RE/MAX®, serving buyers, sellers and investors in Orlando and Miami, Florida, in Portuguese, English and Spanish.",
      "topbar.realtor": "Real Estate Agent affiliated with RE/MAX®",
      "nav.about": "About",
      "nav.services": "Services",
      "nav.listings": "Listings",
      "nav.why": "Why RE/MAX\u00AE",
      "nav.testimonials": "Testimonials",
      "nav.contact": "Contact",
      "nav.cta": "Talk to Benedito",
      "hero.eyebrow": "Benedito \u201cBaruch\u201d Amaral \u00B7 Real Estate Agent \u00B7 RE/MAX®",
      "hero.title": "A long-term view for your next address in Florida.",
      "hero.subtitle": "Buying, selling and investing in real estate, handled with clarity, discretion and method \u2014 in Portuguese, English or Spanish.",
      "hero.cta1": "View listings",
      "hero.cta2": "Schedule a call",
      "hero.stat1.value": "Since 2007",
      "hero.stat1.label": "in real estate",
      "hero.stat2.value": "Since 2016",
      "hero.stat2.label": "in international practice",
      "hero.stat3.label": "languages spoken",
      "about.eyebrow": "About",
      "about.title": "Two names, one commitment: handling every decision as if it were our own.",
      "about.body1": "Benedito \u201cBaruch\u201d Amaral is a licensed Real Estate Agent in Florida with RE/MAX®, with a track record in the Brazilian real estate market since 2007 and international experience since 2016, through a network of strategic partnerships in Brazil, the United States and Portugal.",
      "about.body2": "A specialist in international real estate, he holds the CIPS (Certified International Property Specialist) designation, awarded by the NAR (National Association of REALTORS\u00AE). A master\u2019s candidate in International Business, writer and author of scientific articles on real estate, he brings together experience, academic knowledge and a global outlook to guide clients in building, diversifying and internationalizing their assets.",
      "about.badge.realtor.label": "Real Estate Agent",
      "about.badge.realtor.value": "Affiliated with RE/MAX®",
      "about.badge.license.label": "FL License",
      "about.badge.license.value": "SL3668025",
      "about.badge.languages.label": "Languages",
      "about.badge.languages.value": "Portuguese \u00B7 English \u00B7 Spanish",
      "about.badge.areas.label": "Areas served",
      "about.badge.areas.value": "Orlando and Miami",
      "values.v1.title": "Authority",
      "values.v1.body": "Confident guidance through every stage, from offer to closing, with clear language about risks and timelines.",
      "values.v2.title": "Trust",
      "values.v2.body": "Long-term relationships with clients and with the RE/MAX network, built on transparency in every negotiation.",
      "values.v3.title": "Excellence",
      "values.v3.body": "Attention to the details that matter: market analysis, documentation and after-sale follow-up.",
      "values.v4.title": "Global outlook",
      "values.v4.body": "Multilingual service for families and investors arriving in Florida from anywhere in the world.",
      "services.eyebrow": "Services",
      "services.title": "How I can help you.",
      "services.s1.title": "Buying a home",
      "services.s1.body": "A search guided by real criteria, comparative market analysis, and support through every showing and offer.",
      "services.s2.title": "Selling a home",
      "services.s2.body": "Market valuation, positioning strategy and exposure through the RE/MAX network and the local MLS.",
      "services.s3.title": "Investing in Florida",
      "services.s3.body": "Market insight for international investors, including initial guidance on purchases by non-residents.",
      "services.s4.title": "Relocation",
      "services.s4.body": "Support for Brazilian and Latin American families relocating to Florida.",
      "listings.eyebrow": "Listings",
      "listings.title": "Featured selection.",
      "listings.subtitle": "[Replace with Benedito Amaral\u2019s active listings or the RE/MAX® IDX/MLS feed.]",
      "listings.photoPlaceholder": "Property photo",
      "listings.tag": "Featured",
      "listings.beds": "beds",
      "listings.baths": "baths",
      "listings.disclaimer": "Property information is illustrative only. Before publishing, connect the MLS/IDX feed and include every notice the MLS requires \u2014 MLS logo, IDX attribution text, the data-accuracy disclosure (\u201cInformation deemed reliable but not guaranteed\u201d), and the credits required by the local REALTOR\u00AE association.",
      "why.eyebrow": "The network behind the service",
      "why.title": "Why RE/MAX®?",
      "why.body": "Benedito works as a Real Estate Agent affiliated with RE/MAX®. Each RE/MAX office is independently owned and operated, yet shares an international network of agents, marketing tools and standards of practice that extend the reach of every listing and every search.",
      "why.b1": "International network of affiliated agents and offices.",
      "why.b2": "Expanded exposure for listings through the RE/MAX brand.",
      "why.b3": "Backed by the RE/MAX® office in Boynton Beach, FL.",
      "why.b4": "Each Office Independently Owned and Operated.",
      "testimonials.eyebrow": "Testimonials",
      "testimonials.title": "Clients who already decided with Benedito.",
      "testimonials.t1.quote": "\u201cMore than a real estate professional, we found in Benedito someone we could trust. His experience, transparency and attention to every detail gave us peace of mind throughout the entire process. A level of service that goes beyond the negotiation and shows a real commitment to people.\u201d",
      "testimonials.t2.quote": "\u201cMoving to Florida was one of the most important decisions of our lives. With Benedito\u2019s guidance and care, we found more than a new address: we found the confidence to begin a new chapter of our story.\u201d",
      "testimonials.t3.quote": "\u201cInvesting in Florida with Baruch\u2019s guidance brought me confidence and clarity. His support, from choosing the property to reviewing the results, showed a real commitment to my wealth-building goals.\u201d",
      "testimonials.t1.cite": "\u2014 Almir and Gilda Branco",
      "testimonials.t2.cite": "\u2014 Alex and Juliana",
      "testimonials.t3.cite": "\u2014 Jo\u00E3o Mendes \u2014 Investor",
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
      "contact.phoneLabel": "Phone / WhatsApp (US)",
      "contact.brPhoneLabel": "Phone / WhatsApp (Brazil)",
      "contact.emailLabel": "Email",
      "contact.officeLabel": "Office",
      "contact.officePhoneLabel": "Office phone",
      "contact.siteLabel": "Office website",
      "contact.whatsapp.title": "Talk now on WhatsApp",
      "contact.whatsapp.body": "A direct reply from Benedito on his Brazil WhatsApp, in Portuguese, English or Spanish.",
      "contact.whatsapp.button": "Chat on WhatsApp",
      "footer.tagline": "BARUCH is the personal brand of Benedito Amaral, Real Estate Agent affiliated with RE/MAX®. It is not an independent brokerage.",
      "footer.independent": "Each Office Independently Owned and Operated.",
      "footer.realtor": "Real Estate Agent",
      "footer.eho": "Equal Housing Opportunity",
      "footer.officePhone": "Office: (561) 220-1520",
      "footer.license": "FL License # SL3668025",
      "footer.brazilPhone": "Brazil: +55 11 97109-1775",
      "footer.rights": "All rights reserved."
    },

    es: {
      "meta.title": "Benedito \u201cBaruch\u201d Amaral | Agente Inmobiliario \u00B7 RE/MAX®",
      "meta.description": "Benedito Baruch Amaral, Agente Inmobiliario afiliado a RE/MAX®, atendiendo a compradores, vendedores e inversionistas en Orlando y Miami, Florida, en portugu\u00E9s, ingl\u00E9s y espa\u00F1ol.",
      "topbar.realtor": "Agente Inmobiliario afiliado a RE/MAX®",
      "nav.about": "Sobre m\u00ED",
      "nav.services": "Servicios",
      "nav.listings": "Propiedades",
      "nav.why": "Por qu\u00E9 RE/MAX\u00AE",
      "nav.testimonials": "Testimonios",
      "nav.contact": "Contacto",
      "nav.cta": "Hablar con Benedito",
      "hero.eyebrow": "Benedito \u201cBaruch\u201d Amaral \u00B7 Agente Inmobiliario \u00B7 RE/MAX®",
      "hero.title": "Una visi\u00F3n a largo plazo para tu pr\u00F3xima direcci\u00F3n en Florida.",
      "hero.subtitle": "Compra, venta e inversi\u00F3n inmobiliaria, gestionadas con claridad, discreci\u00F3n y m\u00E9todo \u2014 en portugu\u00E9s, ingl\u00E9s o espa\u00F1ol.",
      "hero.cta1": "Ver propiedades",
      "hero.cta2": "Agendar una llamada",
      "hero.stat1.value": "Desde 2007",
      "hero.stat1.label": "en el mercado inmobiliario",
      "hero.stat2.value": "Desde 2016",
      "hero.stat2.label": "en actuaci\u00F3n internacional",
      "hero.stat3.label": "idiomas de atenci\u00F3n",
      "about.eyebrow": "Sobre m\u00ED",
      "about.title": "Dos nombres, un mismo compromiso: cuidar cada decisi\u00F3n como propia.",
      "about.body1": "Benedito \u201cBaruch\u201d Amaral es agente inmobiliario licenciado en Florida por RE/MAX®, con trayectoria en el mercado inmobiliario brasile\u00F1o desde 2007 y actuaci\u00F3n internacional desde 2016, a trav\u00E9s de una red de alianzas estrat\u00E9gicas en Brasil, Estados Unidos y Portugal.",
      "about.body2": "Especialista en negocios inmobiliarios internacionales, posee la designaci\u00F3n CIPS (Certified International Property Specialist), otorgada por la NAR (National Association of REALTORS\u00AE). Maestrando en International Business, escritor y autor de art\u00EDculos cient\u00EDficos sobre bienes ra\u00EDces, integra experiencia, conocimiento acad\u00E9mico y visi\u00F3n global para orientar a sus clientes en la construcci\u00F3n, diversificaci\u00F3n e internacionalizaci\u00F3n de su patrimonio.",
      "about.badge.realtor.label": "Agente Inmobiliario",
      "about.badge.realtor.value": "Afiliado a RE/MAX®",
      "about.badge.license.label": "Licencia de FL",
      "about.badge.license.value": "SL3668025",
      "about.badge.languages.label": "Idiomas",
      "about.badge.languages.value": "Portugu\u00E9s \u00B7 Ingl\u00E9s \u00B7 Espa\u00F1ol",
      "about.badge.areas.label": "\u00C1reas atendidas",
      "about.badge.areas.value": "Orlando y Miami",
      "values.v1.title": "Autoridad",
      "values.v1.body": "Conducci\u00F3n segura en cada etapa, desde la oferta hasta el cierre, con un lenguaje claro sobre riesgos y plazos.",
      "values.v2.title": "Confianza",
      "values.v2.body": "Relaciones a largo plazo con los clientes y con la red RE/MAX, sostenidas por la transparencia en cada negociaci\u00F3n.",
      "values.v3.title": "Excelencia",
      "values.v3.body": "Atenci\u00F3n a los detalles que marcan la diferencia: an\u00E1lisis de mercado, documentaci\u00F3n y seguimiento postventa.",
      "values.v4.title": "Visi\u00F3n global",
      "values.v4.body": "Atenci\u00F3n multiling\u00FCe para familias e inversionistas que llegan a Florida desde cualquier parte del mundo.",
      "services.eyebrow": "Servicios",
      "services.title": "C\u00F3mo puedo ayudarte.",
      "services.s1.title": "Comprar una propiedad",
      "services.s1.body": "B\u00FAsqueda guiada por criterios reales, an\u00E1lisis comparativo de precios y acompa\u00F1amiento en cada visita y oferta.",
      "services.s2.title": "Vender una propiedad",
      "services.s2.body": "Valoraci\u00F3n de mercado, estrategia de posicionamiento y difusi\u00F3n a trav\u00E9s de la red RE/MAX y del MLS local.",
      "services.s3.title": "Invertir en Florida",
      "services.s3.body": "Lectura de mercado para inversionistas internacionales, con orientaci\u00F3n inicial sobre la compra por no residentes.",
      "services.s4.title": "Reubicaci\u00F3n (Relocation)",
      "services.s4.body": "Apoyo a familias brasile\u00F1as y latinoamericanas en su proceso de mudanza a Florida.",
      "listings.eyebrow": "Propiedades",
      "listings.title": "Selecci\u00F3n destacada.",
      "listings.subtitle": "[Sustituir por las propiedades activas de Benedito Amaral o por el feed de IDX/MLS de RE/MAX®.]",
      "listings.photoPlaceholder": "Foto de la propiedad",
      "listings.tag": "Destacado",
      "listings.beds": "habitaciones",
      "listings.baths": "ba\u00F1os",
      "listings.disclaimer": "La informaci\u00F3n de las propiedades es meramente ilustrativa. Antes de publicar, conectar el feed de MLS/IDX e incluir todos los avisos exigidos por el MLS \u2014 logotipo del MLS, texto de atribuci\u00F3n IDX, el aviso de precisi\u00F3n de los datos (\u201cInformation deemed reliable but not guaranteed\u201d) y los cr\u00E9ditos exigidos por la asociaci\u00F3n local de REALTORS\u00AE.",
      "why.eyebrow": "La red detr\u00E1s del servicio",
      "why.title": "\u00BFPor qu\u00E9 RE/MAX\u00AE?",
      "why.body": "Benedito act\u00FAa como agente inmobiliario afiliado a RE/MAX®. Cada oficina RE/MAX es independiente y de operaci\u00F3n aut\u00F3noma, pero comparte una red internacional de agentes, herramientas de marketing y est\u00E1ndares de trabajo que amplifican el alcance de cada propiedad y de cada b\u00FAsqueda.",
      "why.b1": "Red internacional de agentes y oficinas afiliadas.",
      "why.b2": "Mayor difusi\u00F3n de las propiedades a trav\u00E9s de la marca RE/MAX.",
      "why.b3": "Respaldo de la oficina RE/MAX® en Boynton Beach, FL.",
      "why.b4": "Each Office Independently Owned and Operated.",
      "testimonials.eyebrow": "Testimonios",
      "testimonials.title": "Quienes ya decidieron junto a Benedito.",
      "testimonials.t1.quote": "\u201cM\u00E1s que un profesional del mercado inmobiliario, encontramos en Benedito a alguien en quien pudimos confiar. Su experiencia, transparencia y atenci\u00F3n a cada detalle nos dieron seguridad durante todo el proceso. Un servicio que va m\u00E1s all\u00E1 de la negociaci\u00F3n y demuestra un verdadero compromiso con las personas.\u201d",
      "testimonials.t2.quote": "\u201cMudarnos a Florida fue una de las decisiones m\u00E1s importantes de nuestra vida. Con la orientaci\u00F3n y el cuidado de Benedito, encontramos m\u00E1s que una nueva direcci\u00F3n: encontramos la seguridad para comenzar un nuevo cap\u00EDtulo de nuestra historia.\u201d",
      "testimonials.t3.quote": "\u201cInvertir en Florida con la orientaci\u00F3n de Baruch me dio seguridad y claridad. Su acompa\u00F1amiento, desde la elecci\u00F3n de la propiedad hasta el an\u00E1lisis de los resultados, demostr\u00F3 un verdadero compromiso con mis objetivos patrimoniales.\u201d",
      "testimonials.t1.cite": "\u2014 Almir y Gilda Branco",
      "testimonials.t2.cite": "\u2014 Alex y Juliana",
      "testimonials.t3.cite": "\u2014 Jo\u00E3o Mendes \u2014 Inversionista",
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
      "contact.phoneLabel": "Tel\u00E9fono / WhatsApp (EE. UU.)",
      "contact.brPhoneLabel": "Tel\u00E9fono / WhatsApp (Brasil)",
      "contact.emailLabel": "Correo electr\u00F3nico",
      "contact.officeLabel": "Oficina",
      "contact.officePhoneLabel": "Tel\u00E9fono de la oficina",
      "contact.siteLabel": "Sitio de la oficina",
      "contact.whatsapp.title": "Habla ahora por WhatsApp",
      "contact.whatsapp.body": "Respuesta directa de Benedito por su WhatsApp de Brasil, en portugu\u00E9s, ingl\u00E9s o espa\u00F1ol.",
      "contact.whatsapp.button": "Hablar por WhatsApp",
      "footer.tagline": "BARUCH es la marca personal de Benedito Amaral, agente inmobiliario afiliado a RE/MAX®. No constituye una inmobiliaria independiente.",
      "footer.independent": "Each Office Independently Owned and Operated.",
      "footer.realtor": "Agente Inmobiliario",
      "footer.eho": "Equal Housing Opportunity",
      "footer.officePhone": "Oficina: (561) 220-1520",
      "footer.license": "Licencia de FL n.\u00BA SL3668025",
      "footer.brazilPhone": "Brasil: +55 11 97109-1775",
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

    updateWhatsAppLinks(lang);
  }

  function init() {
    captureOriginal();

    var saved = DEFAULT_LANG;
    try {
      saved = localStorage.getItem(STORAGE_KEY) || DEFAULT_LANG;
    } catch (e) { /* storage indisponível */ }

    if (saved !== DEFAULT_LANG) applyLang(saved);
    else updateWhatsAppLinks(saved);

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
