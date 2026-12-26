type Row = { id: number };
type Where = Record<string, unknown>;

const matches = (where: Where = {}) => (row: Row) =>
  Object.entries(where).every(([key, value]) => (row as Where)[key] === value);

/** Fake TypeORM repository: reads from `rows` and records every call, without a database. */
export function createRepositoryMock<T extends Row>(rows: T[] = []) {
  const first = (where?: Where): T | null => {
    const row = rows.find(matches(where));
    return row ? { ...row } : null;
  };

  return {
    find: vi.fn(async (options?: { where?: Where }) =>
      rows.filter(matches(options?.where)).map((row) => ({ ...row })),
    ),
    findOne: vi.fn(async (options: { where?: Where }) => first(options.where)),
    findOneBy: vi.fn(async (where: Where) => first(where)),
    save: vi.fn(async (entity: Partial<Row>) => {
      entity.id ??= 99;
      return entity;
    }),
    delete: vi.fn(async (_id: number) => ({ affected: 1 })),
  };
}
