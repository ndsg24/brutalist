export type FormKind = 'quick' | 'wholesale' | 'supplier';
export type FieldKey =
  'name' | 'phone' | 'company' | 'city' | 'category' | 'detail' | 'product' | 'volume' | 'mode';
export interface Field {
  key: FieldKey;
  label: string;
  placeholder: string;
  required?: boolean;
  options?: string[];
}
const name: Field = {
  key: 'name',
  label: 'Nombre de contacto',
  placeholder: 'Tu nombre',
  required: true,
};
const phone: Field = {
  key: 'phone',
  label: 'WhatsApp',
  placeholder: '+56 9 0000 0000',
  required: true,
};
export const fields: Record<FormKind, Field[]> = {
  quick: [{ ...name, label: 'Nombre' }, phone],
  wholesale: [
    name,
    { key: 'company', label: 'Empresa o tienda (opcional)', placeholder: 'Nombre de la tienda' },
    phone,
    { key: 'city', label: 'Ciudad', placeholder: 'Tu ciudad', required: true },
    {
      key: 'category',
      label: 'Categoría',
      placeholder: 'Elige una categoría',
      options: ['Vestuario', 'Calzado', 'Ropa interior', 'Varias categorías'],
    },
    { key: 'detail', label: 'Detalle del pedido', placeholder: 'Tallas, colores o modelos' },
  ],
  supplier: [
    name,
    { key: 'company', label: 'Empresa', placeholder: 'Nombre de la tienda', required: true },
    { ...phone, label: 'Teléfono' },
    { key: 'product', label: 'Producto', placeholder: 'Tipo de mercadería', required: true },
    { key: 'volume', label: 'Volumen del lote', placeholder: 'Cantidad aproximada' },
    {
      key: 'mode',
      label: 'Modalidad de venta',
      placeholder: '¿Cómo quieres vender?',
      options: ['Venta pública', 'Venta discreta'],
    },
  ],
};
export const flow = {
  quick: {
    title: 'Consulta rápida',
    category: 'CONTACTO',
    review: 'Revisa tus datos',
    submit: 'Solicitar contacto',
    image: '/design/foto-de-referencia-2d7454b9f7729d31.png',
  },
  wholesale: {
    title: 'Pedido mayorista',
    category: 'PARA TU TIENDA',
    review: 'Revisa tu pedido',
    submit: 'Revisar mi pedido',
    image: '/design/inquiry-wholesale.png',
  },
  supplier: {
    title: 'Ofrece tu inventario',
    category: 'PROVEEDORES',
    review: 'Revisa tu lote',
    submit: 'Revisar mi lote',
    image: '/design/inquiry-supplier.png',
  },
};
export const demo: Record<FieldKey, string> = {
  name: 'Alex Soto',
  phone: '+56 9 0000 0000',
  company: 'Tienda de ejemplo',
  city: 'Concepción',
  category: 'Vestuario',
  detail: 'Seis unidades por modelo, tallas mixtas.',
  product: 'Polerones',
  volume: '120 unidades',
  mode: 'Venta discreta',
};
