import http from 'k6/http';
import { check } from 'k6';
import { BASE_URL } from './config.js';

const JSON_HEADERS = { 'Content-Type': 'application/json', Accept: 'application/json' };

function expectStatus(response, name, expected) {
  const statuses = Array.isArray(expected) ? expected : [expected];
  return check(response, {
    [`${name} -> ${statuses.join('/')}`]: (r) => statuses.includes(r.status),
  });
}

function get(path, name) {
  return http.get(`${BASE_URL}${path}`, { headers: JSON_HEADERS, tags: { name } });
}

function post(path, name, body, token) {
  const headers = token ? { ...JSON_HEADERS, Authorization: `Bearer ${token}` } : JSON_HEADERS;
  return http.post(`${BASE_URL}${path}`, JSON.stringify(body), { headers, tags: { name } });
}

export function listProducts(page = 1) {
  const response = get(`/products?page=${page}`, 'GET /products');
  return expectStatus(response, 'GET /products', 200) ? response.json('data') : [];
}

export function searchProducts(term) {
  const response = get(`/products/search?q=${encodeURIComponent(term)}`, 'GET /products/search');
  return expectStatus(response, 'GET /products/search', 200) ? response.json('data') : [];
}

export function getProduct(id) {
  const response = get(`/products/${id}`, 'GET /products/{id}');
  return expectStatus(response, 'GET /products/{id}', 200);
}

export function getCategoryTree() {
  const response = get('/categories/tree', 'GET /categories/tree');
  return expectStatus(response, 'GET /categories/tree', 200);
}

export function registerUser(user) {
  const response = post('/users/register', 'POST /users/register', user);
  return expectStatus(response, 'POST /users/register', 201);
}

export function login(user) {
  const response = post('/users/login', 'POST /users/login', { email: user.email, password: user.password });
  return expectStatus(response, 'POST /users/login', 200) ? response.json('access_token') : null;
}

export function createCart() {
  const response = post('/carts', 'POST /carts', {});
  return expectStatus(response, 'POST /carts', [200, 201]) ? response.json('id') : null;
}

export function addToCart(cartId, productId, quantity) {
  const response = post(`/carts/${cartId}`, 'POST /carts/{id}', { product_id: productId, quantity });
  return expectStatus(response, 'POST /carts/{id}', [200, 201]);
}

export function createInvoice(token, invoice) {
  const response = post('/invoices', 'POST /invoices', invoice, token);
  return expectStatus(response, 'POST /invoices', 201) ? response.json('invoice_number') : null;
}

export function lookupAddress(country, postcode, houseNumber) {
  const query = `country=${country}&postcode=${encodeURIComponent(postcode)}&house_number=${houseNumber}`;
  const response = get(`/postcode-lookup?${query}`, 'GET /postcode-lookup');
  return expectStatus(response, 'GET /postcode-lookup', 200) ? response.json() : null;
}
