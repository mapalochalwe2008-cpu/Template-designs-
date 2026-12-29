/**
 * Centralized Commercial & Launch Configuration
 *
 * Single source of truth for store readiness, pricing, business identity,
 * fulfillment, and policy fields. Leave fields null/false until verified and
 * confirmed by the business owner—the storefront automatically preserves
 * honest pre-launch messaging until launch details are supplied here.
 */

export interface StoreConfig {
  mode: 'prelaunch' | 'live';
  checkoutEnabled: boolean;
  downloadsEnabled: boolean;
  pricing: {
    amount: number | null;
    currency: string | null;
    fallbackLabel: string;
  };
  business: {
    legalName: string | null;
    supportEmail: string | null;
    country: string | null;
    responseWindow: string | null;
  };
  delivery: {
    brandGuideFormat: 'PDF Guide' | 'Canva Template & PDF' | null;
    canvaCompatibilityVerified: boolean;
    fulfillmentMethod: string | null;
  };
  policies: {
    refundWindowDays: number | null;
    lastUpdated: string | null;
  };
  newsletter: {
    mode: 'local-preview' | 'connected';
  };
}

export const STORE_CONFIG: StoreConfig = {
  mode: 'prelaunch',
  checkoutEnabled: false,
  downloadsEnabled: false,
  pricing: {
    amount: null,
    currency: null,
    fallbackLabel: 'Bundle pricing announced at launch',
  },
  business: {
    legalName: null,
    supportEmail: null,
    country: null,
    responseWindow: null,
  },
  delivery: {
    brandGuideFormat: null,
    canvaCompatibilityVerified: false,
    fulfillmentMethod: null,
  },
  policies: {
    refundWindowDays: null,
    lastUpdated: null,
  },
  newsletter: {
    mode: 'local-preview',
  },
};

export function formatBundlePrice(): string {
  const { amount, currency, fallbackLabel } = STORE_CONFIG.pricing;
  if (amount === null || !currency) return fallbackLabel;
  try {
    return new Intl.NumberFormat(undefined, {
      style: 'currency',
      currency,
    }).format(amount);
  } catch {
    return `${currency} ${amount}`;
  }
}

export function isCheckoutReady(): boolean {
  return (
    STORE_CONFIG.mode === 'live' &&
    STORE_CONFIG.checkoutEnabled &&
    STORE_CONFIG.pricing.amount !== null &&
    Boolean(STORE_CONFIG.pricing.currency)
  );
}

export function getSupportMailto(): string | null {
  const email = STORE_CONFIG.business.supportEmail?.trim();
  return email ? `mailto:${email}` : null;
}
