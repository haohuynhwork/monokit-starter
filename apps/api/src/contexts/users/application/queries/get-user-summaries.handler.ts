import { type IQueryHandler, QueryHandler } from "@nestjs/cqrs";
import { type Db, InjectDb } from "@packages/nest";
import {
  GetUserSummariesQuery,
  type UserSummary,
} from "./get-user-summaries.query.js";

@QueryHandler(GetUserSummariesQuery)
export class GetUserSummariesHandler
  implements IQueryHandler<GetUserSummariesQuery>
{
  constructor(@InjectDb() private readonly db: Db) {}

  async execute({
    userIds,
  }: GetUserSummariesQuery): Promise<Map<bigint, UserSummary>> {
    if (userIds.length === 0) {
      return new Map();
    }
    const rows = await this.db.orm.public.User.select(
      "id",
      "displayName",
      "email",
      "deletedAt",
    )
      .where((u) => u.id.in(userIds))
      .all();
    return new Map(
      rows.map((r) => [
        r.id,
        {
          displayName: r.displayName,
          email: r.email,
          deleted: r.deletedAt !== null,
        },
      ]),
    );
  }
}
