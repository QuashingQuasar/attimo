var klaroConfig = {
  version: 1,
  storageMethod: 'cookie',
  cookieName: 'klaro',
  cookieExpiresAfterDays: 365,
  default: false,
  mustConsent: false,
  acceptAll: true,
  hideDeclineAll: false,
  styling: { theme: ['light', 'bottom'] },
  // Match the page's <html lang> so the banner speaks the visitor's language.
  // Klaro falls back to `zz` for any language without a translations entry.
  lang: (typeof document !== 'undefined' && (document.documentElement.getAttribute('lang') || '').slice(0, 2)) || 'en',
  translations: {
    zz: {
      acceptAll: 'OK',
      declineAll: 'Decline',
      acceptSelected: 'Accept selected',
      purposes: { analytics: 'Analytics', marketing: 'Marketing' },
    },
    en: {
      consentNotice: {
        description: 'We use a few cookies to keep things running smoothly and learn what you enjoy. You can choose what to allow at any time.',
      },
      acceptAll: 'That\'s ok',
      declineAll: 'I decline',
      acceptSelected: 'Accept selected',
      purposes: { analytics: 'Analytics', marketing: 'Marketing' },
    },
    de: {
      consentNotice: {
        description: 'Wir verwenden ein paar Cookies, damit alles reibungslos läuft und wir lernen, was dir gefällt. Du kannst jederzeit wählen, was du zulässt.',
      },
      acceptAll: 'Passt',
      declineAll: 'Ablehnen',
      acceptSelected: 'Auswahl akzeptieren',
      purposes: { analytics: 'Analyse', marketing: 'Marketing' },
    },
    fr: {
      consentNotice: {
        description: 'Nous utilisons quelques cookies pour que tout fonctionne bien et pour comprendre ce que vous aimez. Vous pouvez choisir ce que vous autorisez à tout moment.',
      },
      acceptAll: 'D\'accord',
      declineAll: 'Je refuse',
      acceptSelected: 'Accepter la sélection',
      purposes: { analytics: 'Analyse', marketing: 'Marketing' },
    },
    sv: {
      consentNotice: {
        description: 'Vi använder några cookies för att allt ska fungera smidigt och för att lära oss vad du gillar. Du kan när som helst välja vad du tillåter.',
      },
      acceptAll: 'Det är okej',
      declineAll: 'Jag avböjer',
      acceptSelected: 'Acceptera valda',
      purposes: { analytics: 'Analys', marketing: 'Marknadsföring' },
    },
    da: {
      consentNotice: {
        description: 'Vi bruger nogle få cookies for at holde tingene kørende og lære, hvad du kan lide. Du kan til enhver tid vælge, hvad du vil tillade.',
      },
      acceptAll: 'Det er ok',
      declineAll: 'Nej tak',
      acceptSelected: 'Accepter valgte',
      purposes: { analytics: 'Analyse', marketing: 'Markedsføring' },
    },
    // Klaro 0.7's built-in Czech lacks the notice buttons, so every key is set here.
    cs: {
      consentNotice: {
        description: 'Používáme pár cookies, aby všechno běželo hladce a abychom věděli, co tě baví. Kdykoli si můžeš vybrat, co povolíš.',
        learnMore: 'Vyberu si',
      },
      ok: 'To je v pořádku',
      decline: 'Odmítám',
      acceptAll: 'To je v pořádku',
      declineAll: 'Odmítám',
      acceptSelected: 'Přijmout vybrané',
      purposes: { analytics: 'Analytika', marketing: 'Marketing' },
    },
    it: {
      consentNotice: {
        description: 'Usiamo qualche cookie per far funzionare bene il sito e capire che cosa ti piace. Puoi scegliere che cosa consentire in qualsiasi momento.',
        learnMore: 'Scelgo io',
      },
      ok: 'Va bene',
      decline: 'Rifiuto',
      acceptAll: 'Va bene',
      declineAll: 'Rifiuto',
      acceptSelected: 'Accetta selezionati',
      purposes: { analytics: 'Statistiche', marketing: 'Marketing' },
    },
  },
  services: [
    {
      name: 'google-tag-manager',
      title: 'Google Tag Manager',
      purposes: ['analytics', 'marketing'],
      onAccept: function() {
        // Ad click waiting from the landing page becomes a cookie now that
        // marketing is allowed; middleware.ts re-issues it from the server.
        try {
          var pending = sessionStorage.getItem('attimo_click_pending');
          var current = (document.cookie.match(/(?:^|; )attimo_click=([^;]*)/) || [])[1] || '';
          var sameClick = current && decodeURIComponent(current).split('|')[1] === decodeURIComponent(pending).split('|')[1];
          // Already set by the server for this click: leave that longer-lived cookie alone.
          if (pending && !sameClick) {
            document.cookie = 'attimo_click=' + pending + '; Path=/; Max-Age=7776000; SameSite=Lax; Secure';
          }
          sessionStorage.removeItem('attimo_click_pending');
        } catch (e) {}
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('consent', 'update', { ad_storage: 'granted', ad_personalization: 'granted', ad_user_data: 'granted', analytics_storage: 'granted', functionality_storage: 'granted', personalization_storage: 'granted' });
        // Tag Manager fires the Meta pixel on this event: on the click for a new
        // visitor, on page load for one who said yes before (Klaro runs onAccept
        // again at load).
        window.dataLayer.push({ event: 'consent_granted' });
      },
      onDecline: function() {
        try {
          sessionStorage.removeItem('attimo_click_pending');
          document.cookie = 'attimo_click=; Path=/; Max-Age=0; SameSite=Lax; Secure';
        } catch (e) {}
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('consent', 'update', { ad_storage: 'denied', ad_personalization: 'denied', ad_user_data: 'denied', analytics_storage: 'denied', functionality_storage: 'denied', personalization_storage: 'denied' });
      },
    },
  ],
};
