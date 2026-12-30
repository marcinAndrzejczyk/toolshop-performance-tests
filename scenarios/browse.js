import { group, sleep } from 'k6';
import { getCategoryTree, getProduct, listProducts, searchProducts } from '../lib/api.js';
import { SEARCH_TERMS, pick, thinkTime } from '../lib/data.js';

export function browse() {
  group('browse catalog', () => {
    const products = listProducts(1);
    getCategoryTree();
    sleep(thinkTime());

    listProducts(2);
    sleep(thinkTime());

    searchProducts(pick(SEARCH_TERMS));
    sleep(thinkTime());

    if (products.length > 0) {
      getProduct(pick(products).id);
    }
  });
  sleep(thinkTime());
}
