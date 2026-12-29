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

// Evita inyección de HTML en los correos con lo que escribe el usuario
const escapeHtml = (str = '') =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

export const buildAdminEmailHtml = ({ name, email, message }, t) => `
  <div style="background-color: #020617; padding: 40px; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; color: #f8fafc; border-radius: 12px;">
    <!-- 👇 Pega aquí tu HTML original del correo interno si tenía más diseño -->
    <h2 style="margin-top:0;">${t.adminTitle}</h2>
    <p><strong>Nombre:</strong> ${escapeHtml(name)}</p>
    <p><strong>Email:</strong> ${escapeHtml(email)}</p>
    <p><strong>Mensaje:</strong></p>
    <p style="white-space: pre-line;">${escapeHtml(message)}</p>
  </div>`;

export const buildClientEmailHtml = ({ name }, t) => `
  <div style="max-width: 600px; margin: auto; font-family: 'Segoe UI', Tahoma, sans-serif;">
    <!-- 👇 Pega aquí tu HTML original del correo al cliente si tenía más diseño -->
    <h2>${t.clientHi.replace('{name}', escapeHtml(name))}</h2>
    <p>${t.clientBody}</p>
    <p>${t.clientNextStep}</p>
    <p style="font-style: italic;">${t.clientSlogan}</p>
    <hr />
    <small>${t.clientFooter}</small>
  </div>`;