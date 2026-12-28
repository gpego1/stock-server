import { BadRequestException } from '@nestjs/common';
import { ParseIdPipe } from './parse-id.pipe.js';

describe('ParseIdPipe', () => {
  const pipe = new ParseIdPipe();
  const metadata = { type: 'param', data: 'id' } as const;

  it.each(['1', '2147483647', '-2147483648'])('accepts %s', async (value) => {
    expect(await pipe.transform(value, metadata)).toBe(Number(value));
  });

  it.each(['2147483648', '-2147483649', 'abc', '1.5'])('answers 400 for %s', async (value) => {
    await expect(pipe.transform(value, metadata)).rejects.toThrow(BadRequestException);
  });
});
