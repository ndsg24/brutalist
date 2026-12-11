import {
  DesktopCatalogRibbon,
  DesktopDarkCatalogRibbon,
  MobileCatalogRibbon,
  MobileDarkCatalogRibbon,
} from './ui/molecules/catalog-ribbon';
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
    id: 'news',
    label: 'campaignRibbon',
    desktopHeight: 112,
    mobileHeight: 66,
    artwork: {
      light: { Desktop: DesktopCatalogRibbon, Mobile: MobileCatalogRibbon },
      dark: { Desktop: DesktopDarkCatalogRibbon, Mobile: MobileDarkCatalogRibbon },
    },
  },
  {
    id: 'brands',
    label: 'rotatingBrands',
    desktopHeight: 694,
    mobileHeight: 888,
    artwork: {
      light: { Desktop: DesktopBrandRack, Mobile: MobileBrandRack },
      dark: { Desktop: DesktopDarkBrandRack, Mobile: MobileDarkBrandRack },
    },
  },
  {
    id: 'collections',
    label: 'editorialSelection',
    desktopHeight: 839,
    mobileHeight: 924,
    artwork: {
      light: { Desktop: DesktopCollections, Mobile: MobileCollections },
      dark: { Desktop: DesktopDarkCollections, Mobile: MobileDarkCollections },
    },
  },
  {
    id: 'purchase-guide',
    label: 'purchaseGuide',
    desktopHeight: 424,
    mobileHeight: 572,
    artwork: {
      light: { Desktop: DesktopPurchaseGuide, Mobile: MobilePurchaseGuide },
      dark: { Desktop: DesktopDarkPurchaseGuide, Mobile: MobileDarkPurchaseGuide },
    },
  },
  {
    id: 'community',
    label: 'communitySection',
    desktopHeight: 590,
    mobileHeight: 708,
    artwork: {
      light: { Desktop: DesktopCommunity, Mobile: MobileCommunity },
      dark: { Desktop: DesktopDarkCommunity, Mobile: MobileDarkCommunity },
    },
  },
  {
    id: 'story',
    label: 'founderStory',
    desktopHeight: 620,
    mobileHeight: 769,
    artwork: {
      light: { Desktop: DesktopStory, Mobile: MobileStory },
      dark: { Desktop: DesktopDarkStory, Mobile: MobileDarkStory },
    },
  },
  {
    id: 'store',
    label: 'visitStoreSection',
    desktopHeight: 495,
    mobileHeight: 476,
    artwork: {
      light: { Desktop: DesktopStore, Mobile: MobileStore },
      dark: { Desktop: DesktopDarkStore, Mobile: MobileDarkStore },
    },
  },
  {
    id: 'questions',
    label: 'frequentQuestions',
    desktopHeight: 287,
    mobileHeight: 399,
    artwork: {
      light: { Desktop: DesktopQuestions, Mobile: MobileQuestions },
      dark: { Desktop: DesktopDarkQuestions, Mobile: MobileDarkQuestions },
    },
  },
  {
    id: 'suppliers',
    label: 'inventoryClearance',
    desktopHeight: 237,
    mobileHeight: 239,
    artwork: {
      light: { Desktop: DesktopSuppliers, Mobile: MobileSuppliers },
      dark: { Desktop: DesktopDarkSuppliers, Mobile: MobileDarkSuppliers },
    },
  },
  {
    id: 'contact',
    label: 'footerSection',
    desktopHeight: 294,
    mobileHeight: 429,
    artwork: {
      light: { Desktop: DesktopFooter, Mobile: MobileFooter },
      dark: { Desktop: DesktopDarkFooter, Mobile: MobileDarkFooter },
    },
  },
] as const;
