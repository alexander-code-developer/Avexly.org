import { useSearchParams, Link } from 'react-router-dom';

const messages = {
  inactive: 'Este chip NFC está desactivado actualmente.',
  'not-found': 'No reconocemos este chip NFC.',
  server: 'Ocurrió un problema al procesar el chip. Intenta de nuevo.',
};

export default function ChipStatus() {
  const [params] = useSearchParams();
  const error = params.get('error');

  return (
    <section style={{ padding: '4rem 1rem', textAlign: 'center' }}>
      <h1>Estado del chip</h1>
      <p>{messages[error] || 'Información del chip no disponible.'}</p>
      <Link to="/">Volver al inicio</Link>
    </section>
  );
}