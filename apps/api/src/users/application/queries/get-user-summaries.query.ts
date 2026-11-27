import { Query } from "@nestjs/cqrs";

export interface UserSummary {
  displayName: string;
  email: string;
  deleted: boolean;
}

// Name and email by id, soft-deleted users included (e.g. audit actors);
// ids with no user row (hard-deleted) are left out
export class GetUserSummariesQuery extends Query<Map<bigint, UserSummary>> {
  constructor(readonly userIds: bigint[]) {
    super();
  }
}
