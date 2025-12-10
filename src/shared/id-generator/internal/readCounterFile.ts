import { promises as fs } from 'fs';

/**
 * Reads the counter value from a file
 *
 * @param counterFilePath - Path to the counter file
 * @returns Promise resolving to the counter value (0 if file doesn't exist or is corrupted)
 */
export async function readCounterFile(counterFilePath: string): Promise<number> {
  try {
    const content = await fs.readFile(counterFilePath, 'utf8');
    const parsed = Number.parseInt(content.trim(), 10);
    return Number.isNaN(parsed) || parsed < 0 ? 0 : parsed;
  } catch {
    return 0;
  }
}
