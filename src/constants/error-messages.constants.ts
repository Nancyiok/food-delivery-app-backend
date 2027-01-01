import { MIN_NAME_LENGTH, MIN_PASSWORD_LENGTH } from './auth.constants.js';
import { MIN_ORDER_TOTAL_USD } from './order.constants.js';

export const AUTH_ERRORS = {
  USER_ALREADY_EXISTS: 'User already exists',
  INVALID_REFRESH_TOKEN: 'Invalid refresh token',
  INVALID_CREDENTIALS: 'Invalid credentials',
  PASSWORD_TOO_SHORT: `Password must be at least ${MIN_PASSWORD_LENGTH} characters long`,
  NAME_TOO_SHORT: `Name must be at least ${MIN_NAME_LENGTH} characters long`,
} as const;

export const USER_ERRORS = {
  NOT_FOUND: 'User not found',
} as const;

export const CATEGORY_ERRORS = {
  NOT_FOUND: 'Category not found',
} as const;

export const PRODUCT_ERRORS = {
  NOT_FOUND: 'Product not found',
  LIST_NOT_FOUND: 'Products not found',
} as const;

export const ORDER_ERRORS = {
  TOTAL_TOO_SMALL: `Amount must be at least $${MIN_ORDER_TOTAL_USD.toFixed(2)} usd`,
} as const;
