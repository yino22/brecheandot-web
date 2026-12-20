/* BRECHEANDOT — idioma ES/EN.
   - Primera visita: el idioma sale del dispositivo/navegador del visitante
     (en* → inglés; cualquier otro → español).
   - El botón ES | EN de la barra superior manda después: la elección se
     guarda en localStorage ("brecheandot.lang") y gana sobre la detección.
   - Solo traduce los textos propios del sitio (menús, titulares de sección,
     botones, pies, textos de las páginas y la interfaz del clima). Las
     tarjetas de noticias salen en el idioma en que se publicaron.
   - Sin JavaScript, el sitio queda en español, como siempre. */
(function () {
  "use strict";
  var LS_KEY = "brecheandot.lang";

  var DICT = {
    es: {
      /* ----- Compartido ----- */
      tagline: "Noticias en caliente: lo que está pasando, cuando está pasando.",
      topbar_brand: "BRECHEANDOT · Noticias en caliente",
      logo_alt: "Logo de BRECHEANDOT",
      footer_tagline_short: "Noticias en caliente de Nueva York, República Dominicana y el mundo.",
      footer_home: "Portada",
      footer_about: "Sobre nosotros",
      footer_contact: "Contacto",
      footer_privacy: "Política de privacidad",
      nav_sections: "Secciones",
      nav_general: "General",
      nav_nueva_york: "Nueva York",
      nav_dominicana: "Rep. Dominicana",
      nav_deportes: "Deportes",
      nav_economia: "Economía",
      nav_clima: "Clima",
      nav_entretenimiento: "Entretenimiento",
      nav_videos: "Videos",
      nav_tendencias: "Tendencias",
      social_on_fb: "BRECHEANDOT en Facebook",
      social_on_ig: "BRECHEANDOT en Instagram",
      social_on_tt: "BRECHEANDOT en TikTok",
      social_on_yt: "BRECHEANDOT en YouTube",

      /* ----- Portada: estático ----- */
      title_home: "BRECHEANDOT — Noticias en caliente",
      meta_home: "BRECHEANDOT — Noticias en caliente de Nueva York, República Dominicana y el mundo, en el momento en que salen.",
      live_badge: "En caliente",
      home_updated_default: "La web se actualiza sola con cada noticia",
      latest_story: "Última noticia: ",
      ticker_aria: "Última hora",
      ticker_label: "Última hora",
      ticker_default: "BRECHEANDOT en caliente",
      follow_ig: "Síguenos en Instagram",
      ad_live_all_day: "BRECHEANDOT en vivo, todo el día",
      ad_trending_here: "Lo que está en tendencia, aquí",
      aria_top_story: "Noticia principal",
      aria_how_fed: "Cómo se alimenta esta página",
      flow_h1: "Lo que sale en redes, sale aquí",
      flow_p1: "Cada noticia que BRECHEANDOT publica en sus redes entra también a esta página, con su foto o su video y el enlace al post original.",
      flow_auto: "Automático",
      flow_h2: "Y lo que está en tendencia llega solo",
      flow_p2: "Las noticias en caliente suben directo a esta página, en el momento en que salen.",
      flow_dest_title: "🌐 Esta web",
      flow_dest_text: "brecheandot.com — la noticia llega sola, en el momento.",
      trend_aria: "En tendencia ahora",
      trend_h2: "En tendencia ahora",
      trend_sub: "En caliente, directo a la web",
      latest_aria: "Últimas noticias",
      latest_h2: "Últimas noticias",
      latest_sub: "En el momento en que salen",
      filter_aria: "Filtrar por sección",
      videos_sub: "Los videos de las redes, también en la web",
      viewed_aria: "Lo más visto",
      viewed_h2: "Lo más caliente",
      viewed_sub: "Lo que más está sonando",
      footer_about_long: "Noticias en caliente de Nueva York, República Dominicana y el mundo, en el momento en que salen.",
      footer_sections: "Secciones",
      footer_latest: "Últimas noticias",
      footer_trending: "En tendencia",
      made_by: "Hecho por BRECHEANDOT",

      /* ----- Portada: dinámico (script) ----- */
      sec_general: "General",
      sec_nueva_york: "Nueva York",
      sec_dominicana: "Rep. Dominicana",
      sec_deportes: "Deportes",
      sec_economia: "Economía",
      sec_clima: "Clima",
      sec_entretenimiento: "Entretenimiento",
      hace_min: "Hace {n} min",
      hace_h: "Hace {n} h",
      hace_d: "Hace {n} d",
      view_on: "Ver en ",
      source: "Fuente",
      source_original: "original",
      badge_trending: "En tendencia",
      badge_trending_web: "Tendencia · web",
      empty_hero: "Muy pronto: las noticias de BRECHEANDOT empezarán a llegar solas a esta página.",
      empty_trend: "Lo que entre en caliente aparecerá aquí.",
      empty_news: "Todavía no hay noticias publicadas: la primera que salga en redes o entre en tendencia aparecerá aquí.",
      empty_section: "Todavía no hay noticias en esta sección — están en camino.",
      empty_videos: "Los videos que salgan en redes se verán aquí también.",
      empty_viewed: "Sin datos todavía.",
      filter_all: "Todas",

      /* ----- Nosotros ----- */
      title_about: "Sobre nosotros — BRECHEANDOT",
      meta_about: "Sobre BRECHEANDOT — noticias en caliente de Nueva York, República Dominicana y el mundo.",
      about_h1: "Sobre nosotros",
      about_p1: "<b>BRECHEANDOT</b> es un medio de noticias en caliente. Cubrimos lo que está pasando en <b>Nueva York, República Dominicana y el mundo</b>: sucesos, clima, deportes, entretenimiento y todo lo que le importa a nuestra gente, en español y en inglés.",
      about_p2: "Nacimos en las redes sociales — Facebook, Instagram y TikTok — publicando la noticia en el momento, con su foto o su video real. Esta página, <b>brecheandot.com</b>, es nuestra casa propia en la web.",
      about_h2_how: "Cómo funciona esta página",
      about_p_how: "Detrás de BRECHEANDOT trabaja un sistema propio de detección y publicación:",
      about_li_mirror: "<b>El espejo:</b> cada noticia que publicamos en Facebook, TikTok o Instagram aparece también aquí, con su foto o video y el enlace al post original.",
      about_li_trends: "<b>Las tendencias:</b> las noticias que están en caliente suben directo a esta web, sin esperar a nadie.",
      about_p_result: "El resultado: una portada que se mueve sola, a la velocidad de la noticia.",
      about_h2_line: "Nuestra línea",
      about_p_line: "Noticia real, con su imagen real. Titular claro, texto directo y la fuente a la vista cuando la noticia viene de fuera. Si algo no está confirmado, no lo disfrazamos de confirmado.",

      /* ----- Contacto ----- */
      title_contact: "Contacto — BRECHEANDOT",
      meta_contact: "Contacto — BRECHEANDOT. Escríbenos por nuestras redes oficiales.",
      contact_h1: "Contacto",
      contact_p1: "¿Tienes una noticia, una foto o un video de algo que está pasando? ¿Una corrección? ¿Publicidad? Escríbenos por mensaje directo en cualquiera de nuestros canales oficiales — es la vía más rápida y la que revisamos todos los días:",
      contact_p_tip: "Para enviar una noticia: manda la foto o el video original, el lugar y la hora. Sin imagen real no publicamos: es la regla de la casa.",

      /* ----- Privacidad ----- */
      title_privacy: "Política de privacidad — BRECHEANDOT",
      meta_privacy: "Política de privacidad de BRECHEANDOT — brecheandot.com",
      priv_h1: "Política de privacidad",
      priv_updated: "Última actualización: diciembre de 2026",
      priv_h2_who: "Quiénes somos",
      priv_p_who: "BRECHEANDOT es un medio de noticias que publica en <b>brecheandot.com</b> y en sus redes sociales (Facebook, Instagram y TikTok). Esta página es un sitio estático: no tiene cuentas de usuario, no tiene formularios y no te pide datos para leer las noticias.",
      priv_h2_data: "Qué datos recogemos",
      priv_p_data: "<b>Nosotros, directamente: ninguno.</b> No hay registro, ni comentarios, ni tienda. Los servicios que hacen funcionar la página sí pueden tratar datos técnicos de tu visita:",
      priv_li_host: "<b>Alojamiento (GitHub Pages):</b> como cualquier servidor web, puede registrar tu dirección IP y los datos básicos de la petición en sus registros de seguridad.",
      priv_li_fonts: "<b>Google Fonts:</b> las tipografías se cargan desde los servidores de Google, que reciben tu dirección IP al servirlas.",
      priv_li_analytics: "<b>Google Analytics:</b> usamos este contador de visitas para saber cuánta gente entra, desde qué país o ciudad y qué noticias se leen. Google puede usar cookies para medir esas visitas; los datos que vemos son cifras generales, no tu nombre. Puedes bloquear esas cookies desde los ajustes de tu navegador.",
      priv_li_ads: "<b>Google AdSense (cuando se active):</b> si esta página muestra anuncios de Google, Google y sus socios podrán usar cookies para servir anuncios basados en tus visitas a este y otros sitios. Puedes desactivar la publicidad personalizada en la <a href=\"https://www.google.com/settings/ads\" target=\"_blank\" rel=\"noopener\">configuración de anuncios de Google</a> y consultar cómo usa Google los datos en <a href=\"https://policies.google.com/technologies/partner-sites\" target=\"_blank\" rel=\"noopener\">policies.google.com</a>.",
      priv_h2_cookies: "Cookies",
      priv_p_cookies: "Las cookies que pueden aparecer son las de los servicios anteriores: las del contador de visitas de Google Analytics y, cuando AdSense esté activo, las publicitarias de Google. Puedes bloquearlas o borrarlas desde los ajustes de tu navegador.",
      priv_h2_links: "Enlaces a otros sitios",
      priv_p_links: "Muchas noticias enlazan al post original en Facebook, Instagram o TikTok, y a las fuentes de la noticia. Al salir de brecheandot.com aplican las políticas de privacidad de esos sitios, no la nuestra.",
      priv_h2_minors: "Menores",
      priv_p_minors: "Este sitio publica noticias de interés general y no está dirigido a menores de 13 años ni recoge datos de ellos a sabiendas.",
      priv_h2_changes: "Cambios y contacto",
      priv_p_changes: "Si esta política cambia, la nueva versión se publicará en esta misma página con su fecha. Para cualquier pregunta sobre privacidad, escríbenos por mensaje directo en cualquiera de nuestros canales oficiales: <a href=\"contacto.html\">Contacto</a>.",

      /* ----- Clima: estático ----- */
      title_clima: "Clima — BRECHEANDOT",
      meta_clima: "El clima de tu ubicación en BRECHEANDOT: condiciones actuales, las próximas 24 horas, los próximos 7 días y alertas oficiales.",
      clima_h1: "El clima donde estás",
      clima_intro: "Al entrar, esta página busca tu ubicación y te enseña el tiempo de ahí: cómo está ahora, las próximas 24 horas y los próximos 7 días.",
      wx_searching: "📍 Buscando el clima de tu ubicación…",
      wx_btn_gps: "📍 Usar mi ubicación exacta",
      wx_search_ph: "O busca otra ciudad: Santo Domingo, Miami, Madrid…",
      wx_search_aria: "Buscar otra ciudad",
      wx_btn_search: "Buscar",
      wx_note: "Tu ubicación solo se usa para pedir tu pronóstico. No se envía a ningún servidor de BRECHEANDOT ni queda guardada fuera de tu propio navegador.",
      wx_error: "😕 No pudimos cargar el clima ahora mismo. Revisa tu conexión e inténtalo otra vez.",
      wx_btn_retry: "Reintentar",
      wx_loading: "Cargando el clima…",
      wx_h24: "Próximas 24 horas",
      wx_h24_sub: "Hora por hora",
      wx_d7: "Próximos 7 días",
      wx_d7_sub: "La semana de un vistazo",
      wx_actual_aria: "Condiciones actuales",
      wx_source_note: "Datos del tiempo: Open-Meteo (pronóstico global). Alertas oficiales en Estados Unidos: National Weather Service (weather.gov), el servicio meteorológico del gobierno de EE. UU.",

      /* ----- Clima: dinámico (script) ----- */
      wx_asking: "📍 Pidiendo tu ubicación exacta… si el navegador te pregunta, toca «Permitir».",
      wx_denied: "😕 Tu navegador no compartió la ubicación (permiso denegado o sin señal). Te seguimos mostrando la ubicación aproximada — o busca tu ciudad en el buscador de arriba.",
      wx_msg_gps: "📍 Estás viendo el clima de {n} — tu ubicación.",
      wx_msg_ip: "📍 Estás viendo el clima de {n} — ubicación <b>aproximada</b> según tu conexión. Para la exacta, pulsa «Usar mi ubicación exacta».",
      wx_msg_search: "📌 Estás viendo el clima de {n} — la ciudad que elegiste.",
      wx_msg_default: "📍 No pudimos detectar tu ubicación, así que te mostramos {n}. Busca tu ciudad arriba o activa la ubicación en tu navegador.",
      wx_your_location: "Tu ubicación",
      wx_your_area: "Tu zona",
      wx_ny_name: "Nueva York",
      wx_ny_country: "Estados Unidos",
      wx_humidity: "Humedad",
      wx_wind: "Viento",
      wx_pressure: "Presión",
      wx_highlow: "Máx / Mín hoy",
      wx_sunrise: "Sale el sol",
      wx_sunset: "Se pone el sol",
      wx_precip: "Precipitación",
      wx_updated: "Actualizado: ",
      wx_localtime: " · hora local del lugar",
      wx_feels: "Sensación térmica: ",
      wx_now: "Ahora",
      wx_today: "Hoy",
      wx_no_data: "Sin datos",
      wx_alert_official: "Alerta oficial del tiempo",
      wx_alert_until: "Vigente hasta: ",
      wx_alert_source: "Fuente oficial: National Weather Service (weather.gov)",
      wx_search_short: "Escribe al menos 2 letras de la ciudad.",
      wx_searching_for: "Buscando «{q}»…",
      wx_search_none: "No encontramos esa ciudad. Prueba con otro nombre.",
      wx_search_fail: "La búsqueda falló. Revisa tu conexión e inténtalo otra vez."
    },

    en: {
      /* ----- Shared ----- */
      tagline: "Breaking news: what's happening, when it's happening.",
      topbar_brand: "BRECHEANDOT · Breaking news",
      logo_alt: "BRECHEANDOT logo",
      footer_tagline_short: "Breaking news from New York, the Dominican Republic and the world.",
      footer_home: "Home",
      footer_about: "About us",
      footer_contact: "Contact",
      footer_privacy: "Privacy policy",
      nav_sections: "Sections",
      nav_general: "General",
      nav_nueva_york: "New York",
      nav_dominicana: "Dominican Rep.",
      nav_deportes: "Sports",
      nav_economia: "Economy",
      nav_clima: "Weather",
      nav_entretenimiento: "Entertainment",
      nav_videos: "Videos",
      nav_tendencias: "Trending",
      social_on_fb: "BRECHEANDOT on Facebook",
      social_on_ig: "BRECHEANDOT on Instagram",
      social_on_tt: "BRECHEANDOT on TikTok",
      social_on_yt: "BRECHEANDOT on YouTube",

      /* ----- Home: static ----- */
      title_home: "BRECHEANDOT — Breaking news",
      meta_home: "BRECHEANDOT — Breaking news from New York, the Dominican Republic and the world, the moment it happens.",
      live_badge: "Happening now",
      home_updated_default: "This site updates itself with every story",
      latest_story: "Latest story: ",
      ticker_aria: "Breaking news",
      ticker_label: "Breaking",
      ticker_default: "BRECHEANDOT, happening now",
      follow_ig: "Follow us on Instagram",
      ad_live_all_day: "BRECHEANDOT live, all day",
      ad_trending_here: "What's trending, right here",
      aria_top_story: "Top story",
      aria_how_fed: "How this page is fed",
      flow_h1: "What goes out on social, lands here",
      flow_p1: "Every story BRECHEANDOT posts on its social channels also lands on this page, with its photo or video and a link to the original post.",
      flow_auto: "Automatic",
      flow_h2: "And whatever is trending arrives on its own",
      flow_p2: "Breaking stories go straight to this page, the moment they break.",
      flow_dest_title: "🌐 This website",
      flow_dest_text: "brecheandot.com — the news arrives on its own, right away.",
      trend_aria: "Trending now",
      trend_h2: "Trending now",
      trend_sub: "Happening now, straight to the web",
      latest_aria: "Latest news",
      latest_h2: "Latest news",
      latest_sub: "The moment they break",
      filter_aria: "Filter by section",
      videos_sub: "The social videos, on the web too",
      viewed_aria: "Most viewed",
      viewed_h2: "The hottest",
      viewed_sub: "What everyone is talking about",
      footer_about_long: "Breaking news from New York, the Dominican Republic and the world, the moment it happens.",
      footer_sections: "Sections",
      footer_latest: "Latest news",
      footer_trending: "Trending",
      made_by: "Made by BRECHEANDOT",

      /* ----- Home: dynamic (script) ----- */
      sec_general: "General",
      sec_nueva_york: "New York",
      sec_dominicana: "Dominican Rep.",
      sec_deportes: "Sports",
      sec_economia: "Economy",
      sec_clima: "Weather",
      sec_entretenimiento: "Entertainment",
      hace_min: "{n} min ago",
      hace_h: "{n} h ago",
      hace_d: "{n} d ago",
      view_on: "View on ",
      source: "Source",
      source_original: "original",
      badge_trending: "Trending",
      badge_trending_web: "Trending · web",
      empty_hero: "Coming soon: BRECHEANDOT stories will start arriving on this page on their own.",
      empty_trend: "Whatever heats up will show up here.",
      empty_news: "No stories published yet: the first one to go out on social or start trending will appear here.",
      empty_section: "No stories in this section yet — they're on the way.",
      empty_videos: "Videos posted on social will show up here too.",
      empty_viewed: "No data yet.",
      filter_all: "All",

      /* ----- About ----- */
      title_about: "About us — BRECHEANDOT",
      meta_about: "About BRECHEANDOT — breaking news from New York, the Dominican Republic and the world.",
      about_h1: "About us",
      about_p1: "<b>BRECHEANDOT</b> is a breaking-news outlet. We cover what is happening in <b>New York, the Dominican Republic and the world</b>: incidents, weather, sports, entertainment and everything that matters to our people, in Spanish and English.",
      about_p2: "We were born on social media — Facebook, Instagram and TikTok — posting the news the moment it happens, with its real photo or video. This page, <b>brecheandot.com</b>, is our own home on the web.",
      about_h2_how: "How this page works",
      about_p_how: "Behind BRECHEANDOT there is a detection and publishing system of our own:",
      about_li_mirror: "<b>The mirror:</b> every story we publish on Facebook, TikTok or Instagram also appears here, with its photo or video and a link to the original post.",
      about_li_trends: "<b>Trending:</b> stories that are heating up go straight to this website, without waiting for anyone.",
      about_p_result: "The result: a front page that moves on its own, at the speed of the news.",
      about_h2_line: "Our line",
      about_p_line: "Real news, with its real image. A clear headline, direct text and the source in plain sight when the story comes from outside. If something is not confirmed, we do not dress it up as confirmed.",

      /* ----- Contact ----- */
      title_contact: "Contact — BRECHEANDOT",
      meta_contact: "Contact — BRECHEANDOT. Reach us through our official channels.",
      contact_h1: "Contact",
      contact_p1: "Got a story, a photo or a video of something happening? A correction? Advertising? Message us directly on any of our official channels — it is the fastest way, and the one we check every day:",
      contact_p_tip: "To send a news tip: send the original photo or video, the place and the time. No real image, no publication: that is the house rule.",

      /* ----- Privacy ----- */
      title_privacy: "Privacy policy — BRECHEANDOT",
      meta_privacy: "BRECHEANDOT privacy policy — brecheandot.com",
      priv_h1: "Privacy policy",
      priv_updated: "Last updated: December 2026",
      priv_h2_who: "Who we are",
      priv_p_who: "BRECHEANDOT is a news outlet that publishes at <b>brecheandot.com</b> and on its social channels (Facebook, Instagram and TikTok). This page is a static site: it has no user accounts, no forms and it does not ask for your data to read the news.",
      priv_h2_data: "What data we collect",
      priv_p_data: "<b>From us, directly: none.</b> There is no sign-up, no comments, no store. The services that make this page work may process technical data about your visit:",
      priv_li_host: "<b>Hosting (GitHub Pages):</b> like any web server, it may record your IP address and the basic request data in its security logs.",
      priv_li_fonts: "<b>Google Fonts:</b> the typefaces are loaded from Google's servers, which receive your IP address when serving them.",
      priv_li_analytics: "<b>Google Analytics:</b> we use this visitor counter to know how many people visit, from which country or city, and which stories are read. Google may use cookies to measure those visits; what we see are general figures, not your name. You can block those cookies in your browser settings.",
      priv_li_ads: "<b>Google AdSense (once enabled):</b> if this page shows Google ads, Google and its partners may use cookies to serve ads based on your visits to this and other websites. You can turn off personalized advertising in <a href=\"https://www.google.com/settings/ads\" target=\"_blank\" rel=\"noopener\">Google's ad settings</a> and read how Google uses data at <a href=\"https://policies.google.com/technologies/partner-sites\" target=\"_blank\" rel=\"noopener\">policies.google.com</a>.",
      priv_h2_cookies: "Cookies",
      priv_p_cookies: "The cookies that may appear are those of the services above: Google Analytics' visitor-counter cookies and, once AdSense is active, Google's advertising cookies. You can block or delete them from your browser settings.",
      priv_h2_links: "Links to other sites",
      priv_p_links: "Many stories link to the original post on Facebook, Instagram or TikTok, and to the story's sources. Once you leave brecheandot.com, those sites' privacy policies apply, not ours.",
      priv_h2_minors: "Children",
      priv_p_minors: "This site publishes general-interest news and is not directed at children under 13, nor does it knowingly collect their data.",
      priv_h2_changes: "Changes and contact",
      priv_p_changes: "If this policy changes, the new version will be published on this same page with its date. For any privacy question, message us directly on any of our official channels: <a href=\"contacto.html\">Contact</a>.",

      /* ----- Weather: static ----- */
      title_clima: "Weather — BRECHEANDOT",
      meta_clima: "The weather at your location on BRECHEANDOT: current conditions, the next 24 hours, the next 7 days and official alerts.",
      clima_h1: "The weather where you are",
      clima_intro: "When you open it, this page looks up your location and shows you the weather there: how it is right now, the next 24 hours and the next 7 days.",
      wx_searching: "📍 Looking up the weather at your location…",
      wx_btn_gps: "📍 Use my exact location",
      wx_search_ph: "Or search another city: Santo Domingo, Miami, Madrid…",
      wx_search_aria: "Search another city",
      wx_btn_search: "Search",
      wx_note: "Your location is only used to fetch your forecast. It is not sent to any BRECHEANDOT server and is not stored anywhere outside your own browser.",
      wx_error: "😕 We couldn't load the weather right now. Check your connection and try again.",
      wx_btn_retry: "Retry",
      wx_loading: "Loading the weather…",
      wx_h24: "Next 24 hours",
      wx_h24_sub: "Hour by hour",
      wx_d7: "Next 7 days",
      wx_d7_sub: "Your week at a glance",
      wx_actual_aria: "Current conditions",
      wx_source_note: "Weather data: Open-Meteo (global forecast). Official alerts in the United States: National Weather Service (weather.gov), the U.S. government's weather service.",

      /* ----- Weather: dynamic (script) ----- */
      wx_asking: "📍 Asking for your exact location… if the browser asks, tap “Allow”.",
      wx_denied: "😕 Your browser did not share your location (permission denied or no signal). We are still showing you the approximate location — or search for your city in the search box above.",
      wx_msg_gps: "📍 You are seeing the weather for {n} — your location.",
      wx_msg_ip: "📍 You are seeing the weather for {n} — <b>approximate</b> location based on your connection. For the exact one, tap “Use my exact location”.",
      wx_msg_search: "📌 You are seeing the weather for {n} — the city you picked.",
      wx_msg_default: "📍 We couldn't detect your location, so we are showing you {n}. Search for your city above or turn on location in your browser.",
      wx_your_location: "Your location",
      wx_your_area: "Your area",
      wx_ny_name: "New York",
      wx_ny_country: "United States",
      wx_humidity: "Humidity",
      wx_wind: "Wind",
      wx_pressure: "Pressure",
      wx_highlow: "High / Low today",
      wx_sunrise: "Sunrise",
      wx_sunset: "Sunset",
      wx_precip: "Precipitation",
      wx_updated: "Updated: ",
      wx_localtime: " · local time there",
      wx_feels: "Feels like: ",
      wx_now: "Now",
      wx_today: "Today",
      wx_no_data: "No data",
      wx_alert_official: "Official weather alert",
      wx_alert_until: "In effect until: ",
      wx_alert_source: "Official source: National Weather Service (weather.gov)",
      wx_search_short: "Type at least 2 letters of the city.",
      wx_searching_for: "Searching for “{q}”…",
      wx_search_none: "We couldn't find that city. Try another name.",
      wx_search_fail: "The search failed. Check your connection and try again."
    }
  };

  function detect() {
    try {
      var s = localStorage.getItem(LS_KEY);
      if (s === "es" || s === "en") return s;
    } catch (e) { /* sin guardado */ }
    var langs = (navigator.languages && navigator.languages.length)
      ? navigator.languages : [navigator.language || ""];
    for (var i = 0; i < langs.length; i++) {
      var l = String(langs[i] || "").toLowerCase();
      if (l.indexOf("en") === 0) return "en";
      if (l.indexOf("es") === 0) return "es";
    }
    return "es";
  }

  var lang = detect();
  window.BRECHE_LANG = lang;
  window.BRECHE_I18N = DICT;
  document.documentElement.lang = lang;

  function t(key, vars) {
    var s = (DICT[lang] && DICT[lang][key]) || DICT.es[key] || key;
    if (vars) {
      for (var k in vars) s = s.split("{" + k + "}").join(String(vars[k]));
    }
    return s;
  }
  window.t = t;

  function apply(l) {
    lang = l;
    window.BRECHE_LANG = l;
    document.documentElement.lang = l;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      el.innerHTML = t(el.getAttribute("data-i18n-html"));
    });
    document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      el.getAttribute("data-i18n-attr").split(";").forEach(function (par) {
        var i = par.indexOf(":");
        if (i > 0) el.setAttribute(par.slice(0, i).trim(), t(par.slice(i + 1).trim()));
      });
    });
    document.querySelectorAll("[data-lang-only]").forEach(function (el) {
      el.hidden = el.getAttribute("data-lang-only") !== l;
    });
    document.querySelectorAll(".lang-switch button[data-lang]").forEach(function (b) {
      var on = b.getAttribute("data-lang") === l;
      b.setAttribute("aria-pressed", on ? "true" : "false");
      b.classList.toggle("activo", on);
    });
    window.dispatchEvent(new CustomEvent("breche:lang", { detail: { lang: l } }));
  }
  window.BRECHE_applyLang = apply;
  window.BRECHE_setLang = function (l, save) {
    if (l !== "es" && l !== "en") return;
    if (save) { try { localStorage.setItem(LS_KEY, l); } catch (e) { /* sin guardado */ } }
    apply(l);
  };

  /* Estilos del botón ES | EN (barra superior oscura de todas las páginas) */
  var st = document.createElement("style");
  st.textContent =
    ".lang-switch{display:inline-flex;align-items:center;gap:2px;font-family:'Barlow Condensed',sans-serif;" +
    "font-weight:700;letter-spacing:.08em;font-size:.95rem;color:inherit}" +
    ".lang-switch button{background:transparent;border:0;color:inherit;font:inherit;cursor:pointer;" +
    "padding:6px 7px;min-height:32px;text-transform:uppercase;opacity:.5;border-radius:6px}" +
    ".lang-switch button:hover{opacity:.85}" +
    ".lang-switch button.activo{opacity:1;box-shadow:inset 0 -2px 0 var(--red,#d90429)}" +
    ".lang-switch .sep{opacity:.35}";
  document.head.appendChild(st);

  function buildSwitch() {
    document.querySelectorAll(".topbar .wrap").forEach(function (wrap) {
      if (wrap.querySelector(".lang-switch")) return;
      var div = document.createElement("div");
      div.className = "lang-switch";
      div.setAttribute("role", "group");
      div.setAttribute("aria-label", "Idioma / Language");
      div.innerHTML = '<button type="button" data-lang="es">ES</button>' +
        '<span class="sep" aria-hidden="true">|</span>' +
        '<button type="button" data-lang="en">EN</button>';
      var soc = wrap.querySelector(".socials");
      wrap.insertBefore(div, soc || null);
      div.addEventListener("click", function (ev) {
        var b = ev.target.closest("button[data-lang]");
        if (b) window.BRECHE_setLang(b.getAttribute("data-lang"), true);
      });
    });
  }

  function init() { buildSwitch(); apply(lang); }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else { init(); }
})();
