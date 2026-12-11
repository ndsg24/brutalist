import { Copy } from '@/features/preferences';
function MaximalistaProveedoresMovil({ className }: { className?: string }) {
  return (
    <div
      className={className || 'e518efb80c'}
      data-figma="2017:40593"
      data-name="Maximalista   ·   Proveedores   /   Móvil"
    >
      <p className="e8072039cc" data-figma="2017:40594">
        <Copy
          original={'¿SOBRA STOCK?'}
          es={'¿SOBRA STOCK?'}
          en={'EXTRA STOCK?'}
          pt={'SOBROU ESTOQUE?'}
        />
      </p>
      <p className="e1142af7c9" data-figma="2017:40595">
        <Copy
          original={'Elige venta pública o discreta.'}
          es={'Elige venta pública o discreta.'}
          en={'Choose a public or private sale.'}
          pt={'Escolha venda pública ou discreta.'}
        />
      </p>
      <button
        className="e885032b5c"
        data-figma="2017:40596"
        data-name="Tienda / V2 / Colección / Ofrecer stock"
        aria-label="Ofrecer stock"
        type="button"
        data-action="Tienda / V2 / Colección / Ofrecer stock"
      >
        <p className="ee659b128a" data-figma="2017:40597">
          <Copy
            original={'Ofrecer stock'}
            es={'Ofrecer stock'}
            en={'Offer stock'}
            pt={'Oferecer estoque'}
          />
        </p>
      </button>
    </div>
  );
}

export default function MobileSuppliers() {
  return (
    <div className="ea6a9103dd" data-figma="13:366" data-name="Liquidación de inventario">
      <MaximalistaProveedoresMovil className="efa20eb679" />
    </div>
  );
}
