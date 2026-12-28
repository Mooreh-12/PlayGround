// ---------------------------------------------------------------------------
// Płatności za gemy.
//
// Gra działa w trybie demonstracyjnym: startCheckout() symuluje płatność i po
// chwili zwraca sukces, dzięki czemu można przetestować cały sklep, saldo i
// historię zakupów bez prawdziwych obciążeń.
//
// Aby przyjmować prawdziwe pieniądze, podmień startCheckout() na wywołanie
// backendu (np. Stripe Checkout / Paddle / PayU):
//   1. backend tworzy sesję płatności dla wybranej paczki (price z GEM_PACKS),
//   2. gra przekierowuje gracza do checkoutu,
//   3. webhook po stronie serwera potwierdza opłacenie sesji,
//   4. front odbiera potwierdzenie i dopiero wtedy dodaje gemy do zapisu.
// Nigdy nie ufaj kwocie ani liczbie gemów przesyłanej z przeglądarki.
// ---------------------------------------------------------------------------

export const PAYMENT_CONFIG = {
  provider: 'demo', // po integracji: 'stripe' | 'paddle' | 'payu'
  storeName: 'Rybna Przystań',
  currency: 'PLN',
  methods: [
    { id: 'blik', name: 'BLIK', hint: 'Szybka płatność kodem' },
    { id: 'card', name: 'Karta', hint: 'Visa · Mastercard' },
    { id: 'wallet', name: 'Portfel', hint: 'Apple / Google Pay' },
  ],
};

export function isDemoPayments() {
  return PAYMENT_CONFIG.provider === 'demo';
}

export function paymentMethodName(id) {
  return PAYMENT_CONFIG.methods.find((m) => m.id === id)?.name || 'BLIK';
}

function makeOrderId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return 'RP-' + crypto.randomUUID().slice(0, 8).toUpperCase();
  }
  return 'RP-' + Math.random().toString(36).slice(2, 10).toUpperCase();
}

/**
 * Rozpoczyna płatność za paczkę gemów.
 * @param {{id:string, price:number, priceLabel:string, name:string}} pack
 * @param {string} method
 * @returns {Promise<{ok:boolean, orderId:string, provider:string, demo:boolean}>}
 */
export async function startCheckout(pack, method = 'blik') {
  if (!pack || !Number.isFinite(pack.price) || pack.price <= 0) {
    return { ok: false, orderId: '', provider: PAYMENT_CONFIG.provider, demo: isDemoPayments() };
  }

  if (PAYMENT_CONFIG.provider === 'demo') {
    // Krótka symulacja płatności, żeby widzieć stan „przetwarzanie”.
    await new Promise((resolve) => setTimeout(resolve, 1150));
    return {
      ok: true,
      orderId: makeOrderId(),
      provider: 'demo',
      demo: true,
      method,
    };
  }

  // Miejsce na integrację z prawdziwym operatorem płatności.
  throw new Error('Brak skonfigurowanego operatora płatności. Ustaw PAYMENT_CONFIG.provider = "demo" albo podłącz backend.');
}
