// Who is signed in, as the auth guard resolved it. Plain types, so the
// application layer can use them without importing http.

// A role's key: a built-in one or one an admin created (ideas/users "Roles")
export type Role = string;

// Set on the request by the auth guard from a verified access token
export interface AuthUser {
  id: bigint;
  role: Role;
  // What the role may do (users/domain/permissions.ts), resolved when the
  // request authenticates
  permissions: ReadonlySet<string>;
  // The device's session (auth's UserSession row)
  sessionId: bigint;
}
