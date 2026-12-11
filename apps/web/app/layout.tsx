import type { Metadata } from 'next';
import '@fontsource/bebas-neue/latin-400.css';
import '@fontsource/ibm-plex-mono/latin-500.css';
import '@fontsource-variable/inter/wght.css';
import { Preferences } from '@/features/preferences';
import './globals.css';
export const metadata: Metadata = {
  title: 'Conce Outlet · Ropa y calzado en Concepción',
  description:
    'Descubre marcas en rotación, compra por volumen y visita Conce Outlet en Lincoyán 877.',
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-CL">
      <body>
        <Preferences>{children}</Preferences>
      </body>
    </html>
  );
}
