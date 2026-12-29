// Rutas que empiezan con "/" son internas del frontend.
// Las que empiezan con "http" son externas.
export const nfcChips = [
  {
    id: 'NFC-001',
    nombre: 'Atlante de Tula',
    tipo: 'arqueologia',
    url: '/arqueologia/atlante-tula-01',
    activo: true,
  },
  {
    id: 'NFC-002',
    nombre: 'Veterinaria Dr. Juan',
    tipo: 'cliente',
    url: 'https://veterinariadrjuan.com',
    activo: true,
  },
  {
    id: 'NFC-003',
    nombre: 'Chip desactivado',
    tipo: 'cliente',
    url: 'https://ejemplo.com',
    activo: false,
  },
];

// Hoy es síncrona; si la conviertes en async (BD real), el controller ya usa await.
export const findChipById = async (chipId) =>
  nfcChips.find((chip) => chip.id.toLowerCase() === chipId.toLowerCase()) || null;