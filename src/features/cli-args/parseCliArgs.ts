import type { CliArgs } from './CliArgs';
import { createCliParser } from './internal/createCliParser';

/**
 * Parses command line arguments and returns the parsed CLI options
 *
 * @returns Parsed command line arguments
 */
export function parseCliArgs(): CliArgs {
  const cli = createCliParser();
  const flags = cli.flags;

  return flags satisfies CliArgs;
}
