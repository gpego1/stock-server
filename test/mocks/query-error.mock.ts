import { QueryFailedError } from 'typeorm';

/** Error that TypeORM throws when Postgres rejects a query with the given code. */
export const queryErrorMock = (code: string) =>
  new QueryFailedError('DELETE', [], Object.assign(new Error('query failed'), { code }));
