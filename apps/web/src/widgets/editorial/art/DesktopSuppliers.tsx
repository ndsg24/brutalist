import { Copy } from '@/features/preferences';
function MaximalistaProveedoresEscritorio({ className }: { className?: string }) {
  return (
    <div
      className={className || 'e3feb71756'}
      data-figma="2017:40577"
      data-name="Maximalista   ·   Proveedores   /   Escritorio"
    >
      <p className="ee0ca7d81f" data-figma="2017:40586">
        <Copy
          original={'¿SOBRA STOCK?'}
          es={'¿SOBRA STOCK?'}
          en={'EXTRA STOCK?'}
          pt={'SOBROU ESTOQUE?'}
        />
      </p>
      <p className="e6a34f00f4" data-figma="2017:40589">
        <Copy
          original={'Elige venta pública o discreta.'}
          es={'Elige venta pública o discreta.'}
          en={'Choose a public or private sale.'}
          pt={'Escolha venda pública ou discreta.'}
        />
      </p>
      <button
        className="ecc41caf5b"
        data-figma="2017:40590"
        data-name="Tienda / V2 / Colección / Ofrecer stock"
        aria-label="Ofrecer stock"
        type="button"
        data-action="Tienda / V2 / Colección / Ofrecer stock"
      >
        <p className="e2c6f95409" data-figma="2017:40591">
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

export default function DesktopSuppliers() {
  return (
    <div className="ea6a9103dd" data-figma="13:284" data-name="Liquidación de inventario">
      <MaximalistaProveedoresEscritorio className="e0904b1ec2" />
    </div>
  );
}
