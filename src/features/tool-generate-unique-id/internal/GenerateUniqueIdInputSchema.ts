import { z } from 'zod';

/**
 * Input parameters for the GenerateUniqueId MCP tool
 */
export type GenerateUniqueIdInput = {
  /** How many unique IDs to generate (1-32). Defaults to 1. */
  count?: number;
};

/**
 * Schema for validating GenerateUniqueId tool input parameters
 */
export const GenerateUniqueIdInputSchema = z.object({
  count: z.number().int().min(1).max(32).optional().default(1),
});
