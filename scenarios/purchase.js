import { group, sleep } from 'k6';
import { addToCart, createCart, createInvoice, listProducts, login, lookupAddress, registerUser } from '../lib/api.js';
import { BILLING, newUser, pick, thinkTime } from '../lib/data.js';

export function purchase() {
  group('purchase', () => {
    const user = newUser();
    if (!registerUser(user)) return;

    const token = login(user);
    if (!token) return;
    sleep(thinkTime());

    const products = listProducts(1).filter((p) => p.in_stock && !p.is_rental);
    if (products.length === 0) return;
    sleep(thinkTime());

    const cartId = createCart();
    if (!cartId) return;
    if (!addToCart(cartId, pick(products).id, 1)) return;
    sleep(thinkTime());

    const address = lookupAddress(BILLING.country, BILLING.postcode, BILLING.houseNumber);
    if (!address) return;

    createInvoice(token, {
      billing_street: address.street,
      billing_city: address.city,
      billing_state: address.state,
      billing_country: BILLING.country,
      billing_postal_code: BILLING.postcode,
      cart_id: cartId,
      payment_method: 'cash-on-delivery',
      payment_details: {},
    });
  });
  sleep(thinkTime());
}
