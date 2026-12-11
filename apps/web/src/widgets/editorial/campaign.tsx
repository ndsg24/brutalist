import Image from 'next/image';
import { usePreferences } from '@/features/preferences';
import './campaign.css';

const copy = {
  es: {
    eyebrow: 'CONCEPCIÓN   /   VENTA MAYORISTA',
    first: 'VISTE TU',
    last: 'TIENDA.',
    description: 'Ropa y calzado desde 6 unidades por modelo.',
    shipping: 'Envíos desde Concepción a todo Chile.',
    action: 'Consultar por WhatsApp',
    stamp: 'POR MAYOR',
  },
  en: {
    eyebrow: 'CONCEPCIÓN  /  WHOLESALE',
    first: 'DRESS YOUR',
    last: 'STORE.',
    description: 'Clothing and shoes from 6 units per style.',
    shipping: 'We ship from Concepción across Chile.',
    action: 'Ask on WhatsApp',
    stamp: 'WHOLESALE',
  },
  pt: {
    eyebrow: 'CONCEPCIÓN  /  ATACADO',
    first: 'VISTA SUA',
    last: 'LOJA.',
    description: 'Roupas e calçados a partir de 6 por modelo.',
    shipping: 'Enviamos de Concepción para todo o Chile.',
    action: 'Consultar no WhatsApp',
    stamp: 'ATACADO',
  },
};
export function Campaign() {
  const { language } = usePreferences();
  const t = copy[language ?? 'es'];
  return (
    <div className="campaign" data-name="Campaña / Compra por volumen">
      <div className="campaign-copy">
        <p className="campaign-eyebrow">{t.eyebrow}</p>
        <h2 className="campaign-heading">
          <span>{t.first}</span>
          <span>{t.last}</span>
        </h2>
        <p className="campaign-description">
          {t.description}
          <span>{t.shipping}</span>
        </p>
        <button className="campaign-action" type="button" data-action="Acción / Negro">
          <Image
            src="/design/whatsapp-330f1c06b5540c8f.svg"
            alt=""
            width={18}
            height={18}
            loading="eager"
          />
          <span>{t.action}　↗</span>
        </button>
      </div>
      <div className="campaign-photo" data-name="Fotografía / Campaña">
        <Image
          src="/design/foto-de-referencia-2d7454b9f7729d31.png"
          alt=""
          width={1200}
          height={800}
          sizes="(min-width: 1600px) and (min-aspect-ratio: 2/1) min(50vw, 1542px), (max-width: 559px) 100vw, (min-width: 1440px) 826px, 58vw"
          unoptimized
          fetchPriority="high"
          loading="eager"
        />
        <button
          className="campaign-stamp"
          data-name="Sello de campaña"
          data-action="Sello de campaña"
          type="button"
        >
          {t.stamp}
          <span aria-hidden="true">↗</span>
        </button>
      </div>
    </div>
  );
}
