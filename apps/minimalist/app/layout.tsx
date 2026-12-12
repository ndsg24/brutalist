import type { ReactNode } from 'react';
import DocumentLayout, { metadata } from '@conce/storefront/runtime/layout';
import { DesignScope } from '@conce/storefront/shared/designs/scope';
import './design.css';

export { metadata };

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <DocumentLayout>
      <DesignScope design="minimalist">{children}</DesignScope>
    </DocumentLayout>
  );
}
