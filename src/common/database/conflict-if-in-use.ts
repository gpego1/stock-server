import { ConflictException } from '@nestjs/common';
import { QueryFailedError } from 'typeorm';

// 23001: restrict_violation (ON DELETE RESTRICT), 23503: foreign_key_violation
const IN_USE_CODES = ['23001', '23503'];

/** Runs a delete and answers 409 with `message` when other records still reference the row. */
export async function conflictIfInUse<T>(remove: () => Promise<T>, message: string): Promise<T> {
  try {
    return await remove();
  } catch (error) {
    if (error instanceof QueryFailedError) {
      const { code } = error.driverError as Error & { code?: string };
      if (code && IN_USE_CODES.includes(code)) {
        throw new ConflictException({ message });
      }
    }
    throw error;
  }
}
