'use client';

import { createContext, useContext, type ReactNode } from 'react';
import { storefrontLinks, type DesignId } from './registry';

const DesignContext = createContext<DesignId | undefined>(undefined);

export function DesignScope({ design, children }: { design: DesignId; children: ReactNode }) {
  return (
    <DesignContext.Provider value={design}>
      <div className="direction" data-design={design}>
        {children}
      </div>
    </DesignContext.Provider>
  );
}

export const useDesign = () => useContext(DesignContext);

export const useStoreLinks = () => storefrontLinks(undefined, !!useDesign());
