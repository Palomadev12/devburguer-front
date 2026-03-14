import { loadStripe } from '@stripe/stripe-js';

// Chave Pública Conta Real
// const stripePromise = loadStripe('pk_live_51Rtv3j1iChlenDfDbincmYDkZeWpjrptnSYsJcFJbE0hxJKkF8N0EfU7FzYC8yVd2nEDRaSI72WulmcDtcUtNzSy00leApUurp');

// Chave Pública Conta de Teste
const stripePromise = loadStripe('pk_test_51TAhxwAZDD5EBgxVRysLVMwQ57ATFgh029ocrURuvooNnbg20kYOGZA1ilFkUAuR0lpCwDXOM4M7Paa3TYyeBkDk00LtvZmaUu');

export default stripePromise;
