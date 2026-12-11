import DesktopHeader from './art/DesktopHeader';
import MobileHeader from './art/MobileHeader';
import DesktopDarkHeader from './art/DesktopDarkHeader';
import MobileDarkHeader from './art/MobileDarkHeader';
import DesktopCampaign from './art/DesktopCampaign';
import MobileCampaign from './art/MobileCampaign';
import DesktopDarkCampaign from './art/DesktopDarkCampaign';
import MobileDarkCampaign from './art/MobileDarkCampaign';
import DesktopCatalogRibbon from './art/DesktopCatalogRibbon';
import MobileCatalogRibbon from './art/MobileCatalogRibbon';
import DesktopDarkCatalogRibbon from './art/DesktopDarkCatalogRibbon';
import MobileDarkCatalogRibbon from './art/MobileDarkCatalogRibbon';
import DesktopBrandRack from './art/DesktopBrandRack';
import MobileBrandRack from './art/MobileBrandRack';
import DesktopDarkBrandRack from './art/DesktopDarkBrandRack';
import MobileDarkBrandRack from './art/MobileDarkBrandRack';
import DesktopCollections from './art/DesktopCollections';
import MobileCollections from './art/MobileCollections';
import DesktopDarkCollections from './art/DesktopDarkCollections';
import MobileDarkCollections from './art/MobileDarkCollections';
import DesktopPurchaseGuide from './art/DesktopPurchaseGuide';
import MobilePurchaseGuide from './art/MobilePurchaseGuide';
import DesktopDarkPurchaseGuide from './art/DesktopDarkPurchaseGuide';
import MobileDarkPurchaseGuide from './art/MobileDarkPurchaseGuide';
import DesktopCommunity from './art/DesktopCommunity';
import MobileCommunity from './art/MobileCommunity';
import DesktopDarkCommunity from './art/DesktopDarkCommunity';
import MobileDarkCommunity from './art/MobileDarkCommunity';
import DesktopStory from './art/DesktopStory';
import MobileStory from './art/MobileStory';
import DesktopDarkStory from './art/DesktopDarkStory';
import MobileDarkStory from './art/MobileDarkStory';
import DesktopStore from './art/DesktopStore';
import MobileStore from './art/MobileStore';
import DesktopDarkStore from './art/DesktopDarkStore';
import MobileDarkStore from './art/MobileDarkStore';
import DesktopQuestions from './art/DesktopQuestions';
import MobileQuestions from './art/MobileQuestions';
import DesktopDarkQuestions from './art/DesktopDarkQuestions';
import MobileDarkQuestions from './art/MobileDarkQuestions';
import DesktopSuppliers from './art/DesktopSuppliers';
import MobileSuppliers from './art/MobileSuppliers';
import DesktopDarkSuppliers from './art/DesktopDarkSuppliers';
import MobileDarkSuppliers from './art/MobileDarkSuppliers';
import DesktopFooter from './art/DesktopFooter';
import MobileFooter from './art/MobileFooter';
import DesktopDarkFooter from './art/DesktopDarkFooter';
import MobileDarkFooter from './art/MobileDarkFooter';
export const sections = [
  {
    id: 'inicio',
    label: 'Cabecera · Maximalista',
    desktopHeight: 84,
    mobileHeight: 62,
    variants: [DesktopHeader, MobileHeader, DesktopDarkHeader, MobileDarkHeader],
  },
  {
    id: 'campana',
    label: 'Campaña / Compra por volumen',
    desktopHeight: 816,
    mobileHeight: 782,
    variants: [DesktopCampaign, MobileCampaign, DesktopDarkCampaign, MobileDarkCampaign],
  },
  {
    id: 'novedades',
    label: 'Franja de campaña',
    desktopHeight: 112,
    mobileHeight: 66,
    variants: [
      DesktopCatalogRibbon,
      MobileCatalogRibbon,
      DesktopDarkCatalogRibbon,
      MobileDarkCatalogRibbon,
    ],
  },
  {
    id: 'marcas',
    label: 'Marcas / 16 en rotación',
    desktopHeight: 694,
    mobileHeight: 888,
    variants: [DesktopBrandRack, MobileBrandRack, DesktopDarkBrandRack, MobileDarkBrandRack],
  },
  {
    id: 'lineas',
    label: 'Selección editorial',
    desktopHeight: 839,
    mobileHeight: 924,
    variants: [
      DesktopCollections,
      MobileCollections,
      DesktopDarkCollections,
      MobileDarkCollections,
    ],
  },
  {
    id: 'como-comprar',
    label: 'Cómo comprar',
    desktopHeight: 424,
    mobileHeight: 572,
    variants: [
      DesktopPurchaseGuide,
      MobilePurchaseGuide,
      DesktopDarkPurchaseGuide,
      MobileDarkPurchaseGuide,
    ],
  },
  {
    id: 'comunidad',
    label: 'Comunidad / 300.000 personas',
    desktopHeight: 590,
    mobileHeight: 708,
    variants: [DesktopCommunity, MobileCommunity, DesktopDarkCommunity, MobileDarkCommunity],
  },
  {
    id: 'historia',
    label: 'Historia / Ariel Robles',
    desktopHeight: 620,
    mobileHeight: 769,
    variants: [DesktopStory, MobileStory, DesktopDarkStory, MobileDarkStory],
  },
  {
    id: 'tienda',
    label: 'Visita / Lincoyán 877',
    desktopHeight: 495,
    mobileHeight: 476,
    variants: [DesktopStore, MobileStore, DesktopDarkStore, MobileDarkStore],
  },
  {
    id: 'preguntas',
    label: 'Preguntas frecuentes',
    desktopHeight: 287,
    mobileHeight: 399,
    variants: [DesktopQuestions, MobileQuestions, DesktopDarkQuestions, MobileDarkQuestions],
  },
  {
    id: 'proveedores',
    label: 'Liquidación de inventario',
    desktopHeight: 237,
    mobileHeight: 239,
    variants: [DesktopSuppliers, MobileSuppliers, DesktopDarkSuppliers, MobileDarkSuppliers],
  },
  {
    id: 'contacto',
    label: 'Tienda, redes y privacidad',
    desktopHeight: 294,
    mobileHeight: 429,
    variants: [DesktopFooter, MobileFooter, DesktopDarkFooter, MobileDarkFooter],
  },
] as const;
