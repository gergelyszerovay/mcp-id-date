import { promises as fs } from 'fs';

/**
 * Writes the counter value to a file
 *
 * @param counterFilePath - Path to the counter file
 * @param value - The counter value to write
 * @returns Promise that resolves when the write is complete
 */
export async function writeCounterFile(counterFilePath: string, value: number): Promise<void> {
  await fs.writeFile(counterFilePath, String(value), 'utf8');
}
