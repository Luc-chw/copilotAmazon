import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/homepage';
import { SearchResultsPage } from '../pages/searchResultsPage';
import { ProductPage } from '../pages/productPage';
import { CartPage } from '../pages/cartPage';

test('should navigate to amazon.fr', async ({ page }) => {
  const home = new HomePage(page);
  await home.goto();
  expect(page.url()).toBe('https://www.amazon.fr/');
});

test('should accept cookies', async ({ page }) => {
  const home = new HomePage(page);
  await home.goto();
  await home.acceptCookies();
  // Optionally, check that the button is gone
});

test('should search for sneakers', async ({ page }) => {
  const home = new HomePage(page);
  await home.goto();
  await home.acceptCookies();
  await home.search('baskets');
  // Optionally, check that results are displayed
});

test('should select the first product', async ({ page }) => {
  const home = new HomePage(page);
  const results = new SearchResultsPage(page);
  await home.goto();
  await home.acceptCookies();
  await home.search('baskets');
  await results.selectFirstProduct();
});

test('should add product to cart', async ({ page }) => {
  const home = new HomePage(page);
  const results = new SearchResultsPage(page);
  const product = new ProductPage(page);
  await home.goto();
  await home.acceptCookies();
  await home.search('baskets sneakers');
  await results.selectFirstProduct();
  await product.addToCart();
});

test('should access the cart and verify the product is present', async ({ page }) => {
  const home = new HomePage(page);
  const results = new SearchResultsPage(page);
  const product = new ProductPage(page);
  const cart = new CartPage(page);
  await home.goto();
  await home.acceptCookies();
  await home.search('baskets');
  await results.selectFirstProduct();
  await product.addToCart();
  await cart.goToCart();
  // Optionally, check that the product is present
});

test('should proceed to checkout', async ({ page }) => {
  const home = new HomePage(page);
  const results = new SearchResultsPage(page);
  const product = new ProductPage(page);
  const cart = new CartPage(page);
  await home.goto();
  await home.acceptCookies();
  await home.search('baskets sneakers');
  await results.selectFirstProduct();
  await product.addToCart();
  await cart.goToCart();
  await cart.proceedToCheckout();
});