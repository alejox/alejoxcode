import type { Locale } from "./content";
import type { LegalDoc } from "./legal";
import { site } from "./site";

// Página de Stream Gamepad (app Android): aquí se descarga el programa para PC que la app necesita.
// Es la URL que se da en Google Play (ficha y "Acceso a la app" para los revisores).

export const GAMEPAD_REPO = "https://github.com/alejox/gamepad";

export const gamepadPath: Record<Locale, { home: string; privacy: string }> = {
  es: { home: "/stream-gamepad", privacy: "/stream-gamepad/privacidad" },
  en: { home: "/en/stream-gamepad", privacy: "/en/stream-gamepad/privacy" },
};

const email = site.email;

export const gamepadHome = {
  es: {
    metaTitle: "Stream Gamepad — Programa para PC (Windows y macOS)",
    metaDescription:
      "Descarga gratis el programa para PC de Stream Gamepad: convierte tu teléfono Android en un control por Wi-Fi para Windows y macOS.",
    eyebrow: "App para Android · Programa para PC",
    title: "Stream Gamepad",
    lead: "Stream Gamepad convierte tu teléfono Android en un control para tu computador por Wi-Fi, sin cables. La app necesita este programa gratuito en el PC: recibe los botones del teléfono y los convierte en un control de Xbox 360 o en teclado y ratón.",
    by: "Desarrollado por Alejandro Grajales (AlejoxCode).",
    downloadTitle: "Descarga el programa para PC",
    version: "Versión",
    windows: { label: "Descargar para Windows", hint: "Instalador .exe · Windows 10/11 (64 bits)" },
    macos: { label: "Descargar para macOS", hint: ".dmg · Apple Silicon · macOS 13.5+" },
    allReleases: "Todas las versiones (GitHub)",
    source: "Código fuente",
    stepsTitle: "Cómo probarlo",
    steps: [
      "Descarga e instala el programa para PC. En Windows, ejecuta el instalador y deja marcada la opción «Install ViGEmBus» para usar el teléfono como control de Xbox (pide permisos de administrador). En macOS, abre el .dmg y arrastra AlejoxGamepad a Aplicaciones.",
      "Abre AlejoxGamepad. En Windows se abre http://localhost:7531/ en el navegador con la dirección del PC, el PIN y el modo de entrada. En macOS aparece un icono de control en la barra de menús con la misma información.",
      "Conecta el teléfono y el PC a la misma red Wi-Fi y abre Stream Gamepad en el teléfono.",
      "Toca el botón central («Find PC and connect») y acepta la solicitud en el PC con «Allow». También puedes escribir a mano la dirección del PC, el puerto 7531 y el PIN de 6 dígitos, y tocar «Connect».",
      "Abre un juego o un probador de controles (por ejemplo, el panel de controladores de juego de Windows) y usa el control del teléfono.",
    ],
    notesTitle: "Notas",
    notes: [
      "Los programas no están firmados con un certificado comercial: Windows SmartScreen puede mostrar un aviso (Más información → Ejecutar de todas formas). En macOS, haz clic derecho en la app → Abrir.",
      "En macOS el teléfono envía teclado y ratón: macOS pide el permiso de Accesibilidad para AlejoxGamepad la primera vez.",
      "Si Windows pregunta por el firewall, permite el acceso en redes privadas.",
      "El programa solo funciona dentro de tu red local: no necesita cuenta ni conexión a servidores externos.",
    ],
    contactTitle: "Contacto y soporte",
    contact: `¿Dudas o problemas? Escríbeme a ${email} o abre un issue en GitHub.`,
  },
  en: {
    metaTitle: "Stream Gamepad — PC host program (Windows and macOS)",
    metaDescription:
      "Download the free Stream Gamepad PC program: turn your Android phone into a Wi-Fi controller for Windows and macOS.",
    eyebrow: "Android app · PC program",
    title: "Stream Gamepad",
    lead: "Stream Gamepad turns your Android phone into a Wi-Fi controller for your computer, no cables needed. The app requires this free program on the PC: it receives the phone's input and turns it into an Xbox 360 controller or keyboard and mouse.",
    by: "Developed by Alejandro Grajales (AlejoxCode).",
    downloadTitle: "Download the PC program",
    version: "Version",
    windows: { label: "Download for Windows", hint: ".exe installer · Windows 10/11 (64-bit)" },
    macos: { label: "Download for macOS", hint: ".dmg · Apple Silicon · macOS 13.5+" },
    allReleases: "All versions (GitHub)",
    source: "Source code",
    stepsTitle: "How to test it",
    steps: [
      "Download and install the PC program. On Windows, run the installer and keep \"Install ViGEmBus\" selected to use the phone as an Xbox controller (it needs administrator rights). On macOS, open the .dmg and drag AlejoxGamepad to Applications.",
      "Open AlejoxGamepad. On Windows it opens http://localhost:7531/ in the browser with the PC address, the PIN and the input mode. On macOS a controller icon appears in the menu bar with the same information.",
      "Connect the phone and the PC to the same Wi-Fi network and open Stream Gamepad on the phone.",
      "Tap the center button (\"Find PC and connect\") and approve the request on the PC with \"Allow\". You can also type the PC address, port 7531 and the 6-digit PIN by hand and tap \"Connect\".",
      "Open a game or a controller tester (for example, the Windows game controllers panel) and use the controller on the phone.",
    ],
    notesTitle: "Notes",
    notes: [
      "The programs are not signed with a commercial certificate: Windows SmartScreen may show a warning (More info → Run anyway). On macOS, right-click the app → Open.",
      "On macOS the phone sends keyboard and mouse input: macOS asks for the Accessibility permission for AlejoxGamepad the first time.",
      "If Windows asks about the firewall, allow access on private networks.",
      "The program only works inside your local network: it needs no account and no connection to external servers.",
    ],
    contactTitle: "Contact and support",
    contact: `Questions or problems? Email me at ${email} or open an issue on GitHub.`,
  },
};

// Política de privacidad de la app Android (la URL que va en Google Play). Fuente: docs/store/privacy-policy.md
// del repo alejox/gamepad; si cambia allá, actualízala aquí con la nueva fecha.
const GOOGLE_PARTNERS = "https://policies.google.com/technologies/partner-sites";

export const gamepadPrivacy: Record<Locale, LegalDoc> = {
  es: {
    title: "Política de privacidad de Stream Gamepad",
    description: "Qué datos usa Stream Gamepad, la app de Android que convierte tu teléfono en un control para tu PC, y cómo funcionan los anuncios de Google AdMob.",
    updated: "Actualizada: 3 de diciembre de 2026",
    intro:
      "Stream Gamepad convierte un teléfono Android en un control de juego para un computador de la misma red local. Funciona junto con AlejoxGamepad, el programa que instalas en tu propio computador. Esta política explica qué datos maneja la app y cómo funcionan sus anuncios.",
    sections: [
      {
        heading: "1. Quién la desarrolla",
        paragraphs: [
          `Stream Gamepad la desarrolla Alejandro Grajales (AlejoxCode), responsable de esta política. Página de la app: https://www.alejoxcode.com/stream-gamepad. Código fuente: ${GAMEPAD_REPO}. Contacto: ${email}.`,
        ],
      },
      {
        heading: "2. Datos que maneja la app",
        paragraphs: [
          "Botones del control: las pulsaciones y la posición de los sticks se envían del teléfono al programa de tu computador, por tu red local, para que el computador actúe. No se guardan.",
          "Nombre del dispositivo: al conectarte, el teléfono envía el nombre de su modelo (por ejemplo «SM-G780G») al programa del computador para que reconozcas y apruebes la conexión.",
          "PIN y dirección del computador: el PIN que escribes se envía al programa del computador para emparejar. La dirección y el puerto del computador se guardan en el teléfono para no tener que escribirlos de nuevo. El PIN no se guarda.",
          "Ajustes: el diseño elegido, la distribución de botones, la asignación de teclas y la sensibilidad se guardan solo en el teléfono.",
          "Ninguno de estos datos sale de tu red local ni se envía al desarrollador ni a Google.",
        ],
      },
      {
        heading: "3. Publicidad",
        paragraphs: [
          "La app es gratuita y muestra anuncios de banner de Google AdMob en las pantallas de Conexión y Ajustes. No hay anuncios en la pantalla del control ni en el editor de diseño.",
          "Para mostrar y medir los anuncios, el SDK de anuncios de Google (Google Mobile Ads) incluido en la app recopila datos automáticamente y los envía a Google por una conexión cifrada. Según Google, pueden incluir: el ID de publicidad de Android y otros identificadores del dispositivo o de la app; la dirección IP, que puede usarse para estimar tu ubicación aproximada; cómo usas la app y los anuncios (por ejemplo, aperturas de la app y toques); e información de diagnóstico, como fallos y rendimiento.",
          `Google y sus socios usan estos datos para publicidad, analítica y prevención de fraude, y pueden usarlos para mostrar anuncios personalizados. El desarrollador no recibe ni guarda estos datos, salvo las estadísticas agregadas de anuncios que Google muestra en AdMob. Cómo usa Google los datos de las apps que usan sus servicios: ${GOOGLE_PARTNERS}.`,
        ],
      },
      {
        heading: "4. Tus opciones",
        paragraphs: [
          "Consentimiento: en las regiones que lo exigen (como el Espacio Económico Europeo, el Reino Unido y Suiza), la app pide tu consentimiento antes de solicitar cualquier anuncio. Puedes rechazar los anuncios personalizados.",
          "Cambiar tu elección: abre Settings → Privacy options en la app en cualquier momento para revisarla o cambiarla.",
          "Ajustes de anuncios de Android: en Ajustes → Privacidad → Anuncios (o Google → Anuncios) puedes restablecer o eliminar tu ID de publicidad, lo que impide personalizar anuncios con él.",
        ],
      },
      {
        heading: "5. Lo que la app no hace",
        paragraphs: [
          "No crea cuentas ni pide información personal.",
          "No envía los botones del control, el nombre del dispositivo, el PIN, la dirección del computador ni los ajustes al desarrollador ni a ningún servidor de internet.",
          "No incluye bibliotecas de analítica o seguimiento aparte del SDK de anuncios de Google descrito arriba.",
          "No accede a tus contactos, ubicación precisa, cámara, micrófono ni archivos.",
        ],
      },
      {
        heading: "6. Uso de la red",
        paragraphs: [
          "La conexión del control va solo al programa que eliges, dentro de tu red local. Esa conexión no está cifrada, así que úsala en redes de confianza. Aparte, la app se conecta por internet a los servidores de Google para cargar anuncios y consultar tu consentimiento; si no puede llegar a ellos, sigue funcionando como control.",
        ],
      },
      {
        heading: "7. Eliminar tus datos",
        paragraphs: [
          "Todo lo que guarda la app queda en tu teléfono. Desinstalar la app, o borrar su almacenamiento en los ajustes de Android, lo elimina, incluida tu elección de consentimiento de anuncios. Los datos que Google recopila para publicidad se rigen por la política de Google enlazada arriba; puedes restablecer o eliminar tu ID de publicidad en los ajustes de Android.",
        ],
      },
      {
        heading: "8. Menores",
        paragraphs: [
          "La app no está dirigida a niños. El desarrollador no recopila información personal de nadie; los datos de publicidad los recopila Google como se describe arriba.",
        ],
      },
      {
        heading: "9. Cambios",
        paragraphs: ["Si esta política cambia, la nueva versión se publicará en esta misma dirección con una fecha nueva."],
      },
      {
        heading: "10. Contacto",
        paragraphs: [`Preguntas sobre esta política: escribe a ${email} o abre un issue en ${GAMEPAD_REPO}/issues.`],
      },
    ],
  },
  en: {
    title: "Stream Gamepad Privacy Policy",
    description: "What data Stream Gamepad, the Android app that turns your phone into a controller for your PC, uses and how its Google AdMob ads work.",
    updated: "Last updated: 3 December 2026",
    intro:
      "Stream Gamepad turns an Android phone into a game controller for a computer on the same local network. It works together with the AlejoxGamepad host program that you install on your own computer. This policy explains what data the app handles and how its ads work.",
    sections: [
      {
        heading: "1. Who develops it",
        paragraphs: [
          `Stream Gamepad is developed by Alejandro Grajales (AlejoxCode), who is responsible for this policy. App page: https://www.alejoxcode.com/en/stream-gamepad. Source code: ${GAMEPAD_REPO}. Contact: ${email}.`,
        ],
      },
      {
        heading: "2. Data the app handles",
        paragraphs: [
          "Controller input: button presses and stick positions are sent from the phone to the host program on your computer, over your local network, so the computer can act on them. They are not stored.",
          "Device name: when you connect, the phone sends its model name (for example \"SM-G780G\") to the host program so you can recognise and approve the connection.",
          "Pairing PIN and computer address: the PIN you type is sent to the host program to pair. The computer's address and port are saved on the phone so you do not have to type them again. The PIN is not saved.",
          "Settings: your chosen skin, button layout, key mapping and feel settings are saved on the phone only.",
          "None of the data above leaves your local network, and none of it is sent to the developer or to Google.",
        ],
      },
      {
        heading: "3. Advertising",
        paragraphs: [
          "The app is free and shows banner ads on its Connect and Settings screens through Google AdMob. No ads are shown on the controller screen or in the layout editor.",
          "To deliver and measure ads, the Google Mobile Ads SDK inside the app collects data automatically and sends it to Google over an encrypted connection. According to Google, this may include: the Android advertising ID and other device or app identifiers; the IP address, which may be used to estimate your approximate location; how you interact with the app and with ads (for example app launches and taps); and diagnostic information such as crash and performance data.",
          `Google and its partners use this data for advertising, analytics and fraud prevention, and may use it to show personalised ads. The developer does not receive or store this data, other than the aggregated ad statistics Google reports in AdMob. See how Google uses data from apps that use its services: ${GOOGLE_PARTNERS}.`,
        ],
      },
      {
        heading: "4. Your choices",
        paragraphs: [
          "Consent: in regions that require it (such as the European Economic Area, the United Kingdom and Switzerland), the app asks for your consent before any ad is requested. You can refuse personalised ads.",
          "Changing your choice: open Settings → Privacy options in the app at any time to review or change it.",
          "Android ad settings: in Android Settings → Privacy → Ads (or Google → Ads) you can reset or delete your advertising ID, which stops ads from being personalised with it.",
        ],
      },
      {
        heading: "5. What the app does not do",
        paragraphs: [
          "It does not create accounts or ask for personal information.",
          "It does not send your controller input, device name, PIN, computer address or settings to the developer or to any server on the internet.",
          "It contains no analytics or tracking libraries other than the Google Mobile Ads SDK described above.",
          "It does not access your contacts, precise location, camera, microphone or files.",
        ],
      },
      {
        heading: "6. Network use",
        paragraphs: [
          "The controller connection goes only to the host program you choose, inside your local network. That connection is not encrypted, so use it on networks you trust. Separately, the app contacts Google's servers over the internet to load ads and to check your consent status; the app keeps working as a controller when those servers cannot be reached.",
        ],
      },
      {
        heading: "7. Deleting your data",
        paragraphs: [
          "Everything the app itself saves stays on your phone. Uninstalling the app, or clearing its storage in Android settings, deletes it, including your stored ad consent choice. Data collected by Google for advertising is handled under Google's policy linked above; you can reset or delete your advertising ID in Android settings.",
        ],
      },
      {
        heading: "8. Children",
        paragraphs: [
          "The app is not directed at children. The developer collects no personal information from anyone; advertising data is collected by Google as described above.",
        ],
      },
      {
        heading: "9. Changes",
        paragraphs: ["If this policy changes, the new version will be published at the same address with a new date."],
      },
      {
        heading: "10. Contact",
        paragraphs: [`Questions about this policy: email ${email} or open an issue at ${GAMEPAD_REPO}/issues.`],
      },
    ],
  },
};
