import { sendContactEmails } from '../services/mail.service.js';
import { getTranslation } from '../utils/emailTemplates.js';

export const handleContact = async (req, res) => {
  console.log('📩 [POST /api/contact] Petición entrante');

  const { name, email, message, lang = 'en' } = req.body;
  const t = getTranslation(lang);

  if (!name || !email || !message) {
    console.warn('⚠️ [VALIDATION ERROR]:', { name: !!name, email: !!email, message: !!message });
    return res.status(400).json({ error: t.missingFields });
  }

  try {
    await sendContactEmails({ name, email, message, lang });
    console.log('🎉 [SUCCESS] Proceso completado');
    return res.status(200).json({ success: true, message: t.successResponse });
  } catch (error) {
    console.error('🔥 [BREVO ERROR FATAL]:', error);
    return res.status(500).json({ error: 'Avexly System Failure', details: error.message });
  }
};