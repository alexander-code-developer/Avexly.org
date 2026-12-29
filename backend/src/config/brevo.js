import { BrevoClient } from '@getbrevo/brevo';

console.log('🔍 [ENV CHECK] Validando variables de entorno:');
console.log('  -> BREVO_API_KEY:', process.env.BREVO_API_KEY ? '✅ Presente' : '❌ MISSING / UNDEFINED');
console.log('  -> EMAIL_RECIBIDOR:', process.env.EMAIL_RECIBIDOR ? `✅ (${process.env.EMAIL_RECIBIDOR})` : '❌ MISSING / UNDEFINED');
console.log('  -> FRONTEND_URL:', process.env.FRONTEND_URL ? `✅ (${process.env.FRONTEND_URL})` : '⚠️ No definida (se usará http://localhost:5173)');

export const brevo = new BrevoClient({
  apiKey: process.env.BREVO_API_KEY,
});

export const EMAIL_RECIBIDOR = process.env.EMAIL_RECIBIDOR;