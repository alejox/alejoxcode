import type { Locale } from "./content";
import { site } from "./site";

// Página de Stream Gamepad (app Android): aquí se descarga el programa para PC que la app necesita.
// Es la URL que se da en Google Play (ficha y "Acceso a la app" para los revisores).

export const GAMEPAD_REPO = "https://github.com/alejox/gamepad";

export const gamepadPath: Record<Locale, string> = {
  es: "/stream-gamepad",
  en: "/en/stream-gamepad",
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
