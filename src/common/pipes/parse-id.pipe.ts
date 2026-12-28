import { ArgumentMetadata, BadRequestException, Injectable, ParseIntPipe } from '@nestjs/common';

const MAX_ID = 2147483647;
const MIN_ID = -2147483648;

// Ids are PostgreSQL "integer" columns: anything outside this range makes the query fail.
@Injectable()
export class ParseIdPipe extends ParseIntPipe {
  override async transform(value: string, metadata: ArgumentMetadata): Promise<number | null | undefined> {
    const id = await super.transform(value, metadata);
    if (id == null) return id; // only with { optional: true }
    if (id > MAX_ID) throw new BadRequestException(`Id highest value is ${MAX_ID}`);
    if (id < MIN_ID) throw new BadRequestException(`Id lowest value is ${MIN_ID}`);
    return id;
  }
}
