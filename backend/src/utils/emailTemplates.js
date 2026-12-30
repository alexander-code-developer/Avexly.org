/* ────────────────────────────────────────────────────────────
   PALETA VINO / PASTEL (inline para correos)
   ──────────────────────────────────────────────────────────── */
const PALETTE = {
  wine: '#7B2D3E',
  wineHover: '#9B4458',
  wineDeep: '#2B1B1E',
  rose: '#E8C4C9',
  cream: '#FDF8F6',
  surface: '#FFFFFF',
  elevated: '#F7EFEC',
  border: '#F0E4E1',
  textMain: '#2B1B1E',
  textMuted: '#7A6A6D',
  textSubtle: '#B8A8AB',
};

/* ────────────────────────────────────────────────────────────
   TRADUCCIONES (sin cambios)
   ──────────────────────────────────────────────────────────── */
export const translations = {
  en: {
    adminSubject: '🔔 NEW PROJECT INQUIRY: {name}',
    adminTitle: 'New Inquiry Received',
    clientSubject: "We've received your message - Avexly",
    clientHi: 'Hello {name},',
    clientBody:
      'Thank you for reaching out to <strong>Avexly</strong>. Your message has been successfully transmitted to our development team.',
    clientNextStep:
      'We prioritize quality over speed, yet we aim to respond within 24 hours to discuss how we can bring your vision to life.',
    clientSlogan: 'Crafting digital excellence through clean code.',
    clientFooter: 'Global Operations • High-Impact Software Solutions',
    successResponse: 'Avexly: Emails dispatched successfully',
    missingFields: 'Missing fields',
  },
  es: {
    adminSubject: '🔔 NUEVA SOLICITUD: {name}',
    adminTitle: 'Nueva Solicitud de Proyecto',
    clientSubject: 'Hemos recibido tu mensaje - Avexly',
    clientHi: 'Hola {name},',
    clientBody:
      'Gracias por contactar con <strong>Avexly</strong>. Hemos recibido tu mensaje correctamente y nuestro equipo técnico ya lo está revisando.',
    clientNextStep:
      'Priorizamos la calidad en cada respuesta. Un consultor se pondrá en contacto contigo en las próximas 24 horas.',
    clientSlogan: 'Innovación y eficiencia en cada línea de código.',
    clientFooter: 'Operaciones Globales • Desarrollo de Software de Alto Impacto',
    successResponse: 'Avexly: Correos enviados con éxito',
    missingFields: 'Faltan campos',
  },
};

export const getTranslation = (lang) => translations[lang] || translations.en;

/* ────────────────────────────────────────────────────────────
   ESCAPE HTML (evita inyección)
   ──────────────────────────────────────────────────────────── */
const escapeHtml = (str = '') =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

/* ────────────────────────────────────────────────────────────
   ESTILOS INLINE COMPARTIDOS
   ──────────────────────────────────────────────────────────── */
const S = {
  body: `margin:0;padding:0;background-color:${PALETTE.cream};font-family:'Segoe UI',Tahoma,Geneva,Verdana,sans-serif;`,
  wrapper: `max-width:600px;margin:0 auto;padding:32px 16px;`,
  card: `background-color:${PALETTE.surface};border:1px solid ${PALETTE.border};border-radius:24px;overflow:hidden;box-shadow:0 20px 50px -25px rgba(123,45,62,0.25);`,
  header: `background-color:${PALETTE.wine};padding:28px 32px;`,
  headerBrand: `color:#FFFFFF;font-size:20px;font-weight:900;letter-spacing:-0.02em;margin:0;`,
  headerBrandDot: `color:${PALETTE.rose};`,
  headerSubtitle: `color:rgba(255,255,255,0.7);font-size:11px;letter-spacing:0.3em;text-transform:uppercase;margin:6px 0 0;font-family:'JetBrains Mono',monospace;`,
  content: `padding:32px;`,
  badge: `display:inline-block;padding:6px 12px;border-radius:999px;background-color:${PALETTE.rose};color:${PALETTE.wineDeep};font-size:10px;font-weight:800;letter-spacing:0.2em;text-transform:uppercase;margin-bottom:16px;`,
  h2: `color:${PALETTE.textMain};font-size:24px;font-weight:900;letter-spacing:-0.02em;margin:0 0 12px;`,
  p: `color:${PALETTE.textMuted};font-size:14px;line-height:1.7;margin:0 0 16px;`,
  fieldBox: `background-color:${PALETTE.elevated};border:1px solid ${PALETTE.border};border-radius:16px;padding:16px 20px;margin-bottom:12px;`,
  fieldLabel: `color:${PALETTE.textSubtle};font-size:10px;font-weight:800;letter-spacing:0.2em;text-transform:uppercase;margin:0 0 4px;`,
  fieldValue: `color:${PALETTE.textMain};font-size:14px;font-weight:600;margin:0;word-break:break-word;`,
  messageValue: `color:${PALETTE.textMain};font-size:14px;line-height:1.7;margin:0;white-space:pre-line;word-break:break-word;`,
  button: `display:inline-block;padding:14px 28px;background-color:${PALETTE.wine};color:#FFFFFF;text-decoration:none;border-radius:12px;font-size:13px;font-weight:800;letter-spacing:0.1em;text-transform:uppercase;margin-top:8px;`,
  quoteBox: `background-color:${PALETTE.elevated};border-left:3px solid ${PALETTE.wine};border-radius:12px;padding:16px 20px;margin:24px 0;`,
  quoteText: `color:${PALETTE.textMuted};font-size:13px;line-height:1.6;margin:0;`,
  slogan: `color:${PALETTE.wine};font-size:12px;font-weight:700;font-style:italic;margin:0 0 6px;`,
  footer: `padding:24px 32px;border-top:1px solid ${PALETTE.border};background-color:${PALETTE.elevated};text-align:center;`,
  footerText: `color:${PALETTE.textMuted};font-size:11px;line-height:1.6;margin:0;`,
  footerSmall: `color:${PALETTE.textSubtle};font-size:10px;letter-spacing:0.15em;text-transform:uppercase;margin:8px 0 0;font-family:'JetBrains Mono',monospace;`,
  divider: `height:1px;background-color:${PALETTE.border};margin:24px 0;border:0;`,
};

/* ────────────────────────────────────────────────────────────
   CORREO PARA ADMIN (te llega a ti)
   ──────────────────────────────────────────────────────────── */
export const buildAdminEmailHtml = ({ name, email, message }, t) => `
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(t.adminTitle)}</title>
</head>
<body style="${S.body}">
  <div style="${S.wrapper}">
    <div style="${S.card}">

      <!-- HEADER VINO -->
      <div style="${S.header}">
        <p style="${S.headerBrand}">AVE<span style="${S.headerBrandDot}">XLY</span></p>
        <p style="${S.headerSubtitle}">Engineering the next era</p>
      </div>

      <!-- CONTENIDO -->
      <div style="${S.content}">
        <span style="${S.badge}">NEW INQUIRY</span>
        <h2 style="${S.h2}">${escapeHtml(t.adminTitle)}</h2>

        <div style="${S.fieldBox}">
          <p style="${S.fieldLabel}">Nombre</p>
          <p style="${S.fieldValue}">${escapeHtml(name)}</p>
        </div>

        <div style="${S.fieldBox}">
          <p style="${S.fieldLabel}">Email</p>
          <p style="${S.fieldValue}">
            <a href="mailto:${escapeHtml(email)}" style="color:${PALETTE.wine};text-decoration:none;">${escapeHtml(email)}</a>
          </p>
        </div>

        <div style="${S.fieldBox}">
          <p style="${S.fieldLabel}">Mensaje</p>
          <p style="${S.messageValue}">${escapeHtml(message)}</p>
        </div>

        <hr style="${S.divider}" />

        <a href="mailto:${escapeHtml(email)}" style="${S.button}">
          Responder al cliente
        </a>
      </div>

      <!-- FOOTER -->
      <div style="${S.footer}">
        <p style="${S.slogan}">${escapeHtml(t.clientSlogan)}</p>
        <p style="${S.footerText}">${escapeHtml(t.clientFooter)}</p>
      </div>

    </div>
  </div>
</body>
</html>`;

/* ────────────────────────────────────────────────────────────
   CORREO PARA CLIENTE
   ──────────────────────────────────────────────────────────── */
export const buildClientEmailHtml = ({ name }, t) => `
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(t.clientSubject)}</title>
</head>
<body style="${S.body}">
  <div style="${S.wrapper}">
    <div style="${S.card}">

      <!-- HEADER VINO -->
      <div style="${S.header}">
        <p style="${S.headerBrand}">AVE<span style="${S.headerBrandDot}">XLY</span></p>
        <p style="${S.headerSubtitle}">Engineering the next era</p>
      </div>

      <!-- CONTENIDO -->
      <div style="${S.content}">
        <h2 style="${S.h2}">${t.clientHi.replace('{name}', escapeHtml(name))}</h2>
        <p style="${S.p}">${t.clientBody}</p>
        <p style="${S.p}">${t.clientNextStep}</p>

        <div style="${S.quoteBox}">
          <p style="${S.slogan}">${escapeHtml(t.clientSlogan)}</p>
          <p style="${S.footerText}">${escapeHtml(t.clientFooter)}</p>
        </div>
      </div>

      <!-- FOOTER -->
      <div style="${S.footer}">
        <p style="${S.footerSmall}">© ${new Date().getFullYear()} Avexly • All rights reserved</p>
      </div>

    </div>
  </div>
</body>
</html>`;