'use client';
import { useState } from 'react';
import { Dialog } from '@/shared/ui/dialog';
import { InquiryField } from './inquiry-field';
import './inquiry.css';
import { fields, flow, demo, type FieldKey, type FormKind } from './forms';
const phone = '56999295569';
type Screen = 'whatsapp' | 'form' | 'review' | 'success' | 'failure' | 'help' | 'more' | 'privacy';
export function Inquiry({ intent, onClose }: { intent: string; onClose: () => void }) {
  const [kind, setKind] = useState<FormKind>(
    intent.includes('stock') ? 'supplier' : /mayor|Paso/.test(intent) ? 'wholesale' : 'quick',
  );
  const [screen, setScreen] = useState<Screen>(
    intent.includes('Privacidad')
      ? 'privacy'
      : /Ayuda|Consulta \/ [0-9]/.test(intent)
        ? 'help'
        : /whats|Acción \/ Negro/i.test(intent)
          ? 'whatsapp'
          : 'form',
  );
  const [values, setValues] = useState<Partial<Record<FieldKey, string>>>({});
  const model = flow[kind],
    all = fields[kind];
  const titles: Record<Screen, string> = {
    whatsapp: 'Tu mensaje',
    form: model.title,
    review: model.review,
    success: 'Solicitud recibida',
    failure: 'Sin confirmación',
    help: 'Antes de comprar',
    more: 'Más preguntas',
    privacy: 'Tus datos',
  };
  const jump = (f: FormKind) => {
    setKind(f);
    setScreen('form');
  };
  const msg = [
    model.title,
    intent.startsWith('Consultar /') ? intent : '',
    ...all.filter((f) => values[f.key]).map((f) => f.label + ' · ' + values[f.key]),
  ]
    .filter(Boolean)
    .join('\n');
  return (
    <Dialog label={titles[screen]} onClose={onClose}>
      <div className="inquiry-sheet" data-kind={kind} data-screen={screen}>
        <aside className="inquiry-rail" aria-hidden="true">
          <div className="rail-photo" style={{ backgroundImage: 'url(' + model.image + ')' }} />
          <strong>CONCE.OUTLET</strong>
          <p>
            {kind === 'supplier'
              ? 'Ofrece tu inventario con la visibilidad que prefieras.'
              : 'Desde seis unidades por modelo. Retiro en tienda o envío a tu ciudad.'}
          </p>
          <small>CONCEPCIÓN　 /　 CHILE</small>
        </aside>
        <div className="inquiry-content">
          <div className="inquiry-bar">
            CO　/　
            {screen === 'review'
              ? 'REVISIÓN'
              : screen === 'help'
                ? 'AYUDA'
                : screen === 'whatsapp'
                  ? 'WHATSAPP'
                  : model.category}
            <button aria-label="Cerrar ventana" onClick={onClose}>
              Cerrar  ×
            </button>
          </div>
          <div className="inquiry-fields">
            <h2>{titles[screen]}</h2>
            {screen === 'form' ? (
              <>
                {intent.startsWith('Consultar /') && <p>{intent}</p>}
                <p className="inquiry-intro">
                  {kind === 'quick' ? (
                    <>
                      Escribe tus datos de contacto.
                      <br />
                      Te contactaremos por WhatsApp.
                    </>
                  ) : (
                    'Los campos con * son obligatorios.'
                  )}
                </p>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setScreen('review');
                  }}
                >
                  {all.map((f) => (
                    <InquiryField
                      key={f.key}
                      field={f}
                      value={values[f.key] || ''}
                      onChange={(v) => setValues((previous) => ({ ...previous, [f.key]: v }))}
                    />
                  ))}
                  {kind === 'quick' && (
                    <p className="inquiry-minimum">Desde 6 unidades por modelo.</p>
                  )}
                  <button className="primary">{model.submit}</button>
                </form>
                {kind === 'quick' && (
                  <div className="inquiry-more">
                    <button className="inquiry-alt" onClick={() => jump('wholesale')}>
                      Completar pedido mayorista
                    </button>
                    <button className="inquiry-link" onClick={() => jump('supplier')}>
                      Quiero ofrecer un lote
                    </button>
                  </div>
                )}
                <footer className="inquiry-foot">
                  {kind === 'quick' && (
                    <p>
                      Al continuar aceptas el uso de tus datos
                      <br />
                      para responder esta consulta.
                    </p>
                  )}
                  <div className="inquiry-links">
                    <button onClick={() => setScreen('privacy')}>Ver privacidad</button>
                    <button onClick={() => setValues({ ...demo })}>Usar ejemplo</button>
                  </div>
                </footer>
              </>
            ) : screen === 'whatsapp' ? (
              <div className="whatsapp-preview">
                <p>Vista previa. Prepara tu consulta antes de salir.</p>
                <div>
                  <small>PARA　 /　 CONCE OUTLET</small>
                  <p>
                    Hola, me gustaría conocer el stock disponible, las tallas y los precios por
                    mayor.
                  </p>
                </div>
                <p>En esta demostración nadie recibirá la consulta.</p>
                <button className="primary" onClick={() => setScreen('success')}>
                  Simular envío por WhatsApp
                </button>
                <button className="inquiry-alt" onClick={() => jump('wholesale')}>
                  Agregar datos del pedido
                </button>
                <button className="inquiry-link" onClick={() => jump('quick')}>
                  Prefiero que me contacten
                </button>
              </div>
            ) : screen === 'review' ? (
              <>
                <p>Simulación de envío. No se guardarán tus datos ni se contactará a la tienda.</p>
                <dl className="form-review">
                  {all.map((f) => (
                    <div key={f.key}>
                      <dt>{f.label}</dt>
                      <dd>{values[f.key] || 'Sin indicar'}</dd>
                    </div>
                  ))}
                </dl>
                <button className="primary" onClick={() => setScreen('success')}>
                  Confirmar simulación
                </button>
                <div className="inquiry-links">
                  <button onClick={() => setScreen('form')}>Editar mis datos</button>
                  <button onClick={() => setScreen('failure')}>Probar un fallo de conexión</button>
                </div>
              </>
            ) : screen === 'success' ? (
              <>
                <p>
                  Simulación completada. Si quieres contactar a Conce Outlet, puedes abrir WhatsApp,
                  revisar tu mensaje y enviarlo tú.
                </p>
                <a
                  className="primary"
                  href={'https://wa.me/' + phone + '?text=' + encodeURIComponent(msg)}
                  target="_blank"
                  rel="noreferrer"
                >
                  Abrir WhatsApp ↗
                </a>
              </>
            ) : screen === 'failure' ? (
              <>
                <p>No se ha enviado ninguna solicitud. Tus datos siguen en el formulario.</p>
                <button className="primary" onClick={() => setScreen('success')}>
                  Reintentar
                </button>
              </>
            ) : screen === 'privacy' ? (
              <>
                <p>
                  El carrito se guarda en este navegador. Los datos de este formulario solo se
                  mantienen mientras la ventana está abierta. Si eliges abrir WhatsApp, podrás
                  revisar el mensaje antes de enviarlo.
                </p>
                <button className="secondary" onClick={() => setScreen('form')}>
                  Volver
                </button>
              </>
            ) : (
              <>
                <p>Información para pedidos por mayor.</p>
                {(screen === 'help'
                  ? [
                      [
                        '¿Cuál es el mínimo?',
                        'Seis unidades de un mismo modelo. Confirma las tallas y los colores antes de pagar.',
                      ],
                      [
                        '¿Cómo se paga?',
                        'Por transferencia a distancia, una vez confirmado el stock. En tienda también puedes usar tarjeta.',
                      ],
                      [
                        '¿Dónde retiro?',
                        'En Lincoyán 877, Concepción. También puedes pedir despacho por Starken o Blue Express.',
                      ],
                      [
                        '¿Cómo ofrezco un lote?',
                        'Indica el producto, la cantidad y si prefieres una venta pública o discreta.',
                      ],
                    ]
                  : [
                      [
                        '¿Qué tallas hay?',
                        'La tienda confirma las tallas disponibles de cada modelo.',
                      ],
                      [
                        '¿Cuándo se confirma el pedido?',
                        'Cuando la tienda revisa tu selección y confirma la disponibilidad.',
                      ],
                    ]
                ).map(([q, a]) => (
                  <div className="answer" key={q}>
                    <b>{q}</b>
                    <p>{a}</p>
                  </div>
                ))}
                <button className="primary" onClick={() => jump('wholesale')}>
                  Consultar por mayor
                </button>
                <div className="inquiry-links">
                  <button onClick={() => jump('supplier')}>Ofrecer inventario</button>
                  <button onClick={() => setScreen(screen === 'help' ? 'more' : 'help')}>
                    {screen === 'help' ? 'Más preguntas' : 'Volver'}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </Dialog>
  );
}
