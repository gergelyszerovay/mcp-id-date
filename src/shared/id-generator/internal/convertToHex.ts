/**
 * Converts a number to an 8-digit hexadecimal string
 *
 * @param value - The number to convert
 * @returns 8-digit hex string (lowercase)
 */
export function convertToHex(value: number): string {
  const hex = (value >>> 0).toString(16).toLowerCase();
  return hex.padStart(8, '0');
}
