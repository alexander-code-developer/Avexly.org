import { findChipById } from '../data/nfcChips.js';

const getFrontendUrl = () => (process.env.FRONTEND_URL || 'http://localhost:5173').replace(/\/$/, '');

// Convierte rutas internas ("/arqueologia/...") en URLs absolutas del frontend
const resolveTargetUrl = (url) => (url.startsWith('/') ? `${getFrontendUrl()}${url}` : url);

export const handleRedirect = async (req, res) => {
  const { chipId } = req.params;

  // Evita que el chip dure cacheado en el navegador: si cambias el destino, se refleja al instante
  res.set('Cache-Control', 'no-store');

  try {
    const chip = await findChipById(chipId);

    if (!chip) {
      console.warn(`⚠️ [NFC] Chip no encontrado: ${chipId}`);
      return res.redirect(302, `${getFrontendUrl()}/chip-status?error=not-found`);
    }

    if (!chip.activo) {
      console.warn(`⚠️ [NFC] Chip inactivo: ${chip.id}`);
      return res.redirect(302, `${getFrontendUrl()}/chip-status?error=inactive`);
    }

    const target = resolveTargetUrl(chip.url);
    console.log(`📲 [NFC] ${chip.id} → ${target}`);
    return res.redirect(302, target);
  } catch (error) {
    console.error('🔥 [NFC ERROR]:', error);
    return res.redirect(302, `${getFrontendUrl()}/chip-status?error=server`);
  }
};