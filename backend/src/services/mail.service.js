import { brevo, EMAIL_RECIBIDOR } from '../config/brevo.js';
import {
  getTranslation,
  buildAdminEmailHtml,
  buildClientEmailHtml,
} from '../utils/emailTemplates.js';

export const sendContactEmails = async ({ name, email, message, lang = 'en' }) => {
  const t = getTranslation(lang);

  console.log(`📤 [BREVO 1/2] Enviando notificación interna a: ${EMAIL_RECIBIDOR}...`);
  const adminResult = await brevo.transactionalEmails.sendTransacEmail({
    subject: t.adminSubject.replace('{name}', name),
    sender: { name: 'Avexly Intelligence', email: EMAIL_RECIBIDOR },
    to: [{ email: EMAIL_RECIBIDOR }],
    replyTo: { email, name },
    htmlContent: buildAdminEmailHtml({ name, email, message }, t),
  });
  console.log('✅ [BREVO 1/2 OK]:', adminResult?.messageId || adminResult);

  console.log(`📤 [BREVO 2/2] Enviando confirmación al cliente: ${email}...`);
  const clientResult = await brevo.transactionalEmails.sendTransacEmail({
    subject: t.clientSubject,
    sender: { name: 'Alexander | Avexly', email: EMAIL_RECIBIDOR },
    to: [{ email, name }],
    htmlContent: buildClientEmailHtml({ name }, t),
  });
  console.log('✅ [BREVO 2/2 OK]:', clientResult?.messageId || clientResult);

  return { adminResult, clientResult };
};