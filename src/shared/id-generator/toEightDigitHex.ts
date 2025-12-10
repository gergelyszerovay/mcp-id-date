import { convertToHex } from './internal/convertToHex';

/**
 * Converts a number to an 8-digit hexadecimal string
 *
 * @param value - The number to convert
 * @returns 8-digit hex string (lowercase)
 */
export function toEightDigitHex(value: number): string {
  return convertToHex(value);
}
