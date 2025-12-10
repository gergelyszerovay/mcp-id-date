import { isError } from '@shared/core/isError';

/**
 * Type guard to check if an error is a NodeJS ErrnoException
 *
 * @param error - The error to check
 * @returns True if the error is an ErrnoException
 */
export function isErrnoException(error: unknown): error is NodeJS.ErrnoException {
  return isError(error) && 'code' in error;
}
