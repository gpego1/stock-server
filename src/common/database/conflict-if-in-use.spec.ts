import { ConflictException } from '@nestjs/common';
import { queryErrorMock } from '../../../test/mocks/query-error.mock.js';
import { conflictIfInUse } from './conflict-if-in-use.js';

describe('conflictIfInUse', () => {
  it('returns the result when the delete succeeds', async () => {
    expect(await conflictIfInUse(async () => 'ok', 'in use')).toBe('ok');
  });

  it.each(['23001', '23503'])('throws 409 with the message for code %s', async (code) => {
    const promise = conflictIfInUse(() => Promise.reject(queryErrorMock(code)), 'in use');
    await expect(promise).rejects.toThrow(new ConflictException({ message: 'in use' }));
  });

  it('keeps any other error', async () => {
    const queryError = queryErrorMock('22P02');
    await expect(conflictIfInUse(() => Promise.reject(queryError), 'in use')).rejects.toBe(queryError);
    const error = new Error('connection lost');
    await expect(conflictIfInUse(() => Promise.reject(error), 'in use')).rejects.toBe(error);
  });
});
