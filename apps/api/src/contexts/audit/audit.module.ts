import { Global, Module } from "@nestjs/common";
import { AUDIT_WRITER } from "../../common/infrastructure/audit-writer.js";
import { PurgeAuditEventsHandler } from "./application/commands/purge-audit-events.handler.js";
import { RecordAuditEventHandler } from "./application/commands/record-audit-event.handler.js";
import { LoginFailedAuditor } from "./application/events/auth/login-failed.handler.js";
import { LoginSucceededAuditor } from "./application/events/auth/login-succeeded.handler.js";
import { PasswordResetAuditor } from "./application/events/auth/password-reset.handler.js";
import { SessionRevokedAuditor } from "./application/events/auth/session-revoked.handler.js";
import { SessionsRevokedAuditor } from "./application/events/auth/sessions-revoked.handler.js";
import { ConfigResetAuditor } from "./application/events/configs/config-reset.handler.js";
import { ConfigUpdatedAuditor } from "./application/events/configs/config-updated.handler.js";
import { PageDeletedAuditor } from "./application/events/pages/page-deleted.handler.js";
import { PagePublishedAuditor } from "./application/events/pages/page-published.handler.js";
import { PageUnpublishedAuditor } from "./application/events/pages/page-unpublished.handler.js";
import { PostDeletedAuditor } from "./application/events/posts/post-deleted.handler.js";
import { PostMovedAuditor } from "./application/events/posts/post-moved.handler.js";
import { PostPublishedAuditor } from "./application/events/posts/post-published.handler.js";
import { PostUnpublishedAuditor } from "./application/events/posts/post-unpublished.handler.js";
import { OrderCancelledAuditor } from "./application/events/shop/order-cancelled.handler.js";
import { OrderPaymentChangedAuditor } from "./application/events/shop/order-payment-changed.handler.js";
import { OrderPlacedAuditor } from "./application/events/shop/order-placed.handler.js";
import { OrderStatusChangedAuditor } from "./application/events/shop/order-status-changed.handler.js";
import { ProductDeletedAuditor } from "./application/events/shop/product-deleted.handler.js";
import { AssetDeletedAuditor } from "./application/events/storage/asset-deleted.handler.js";
import { AssetVisibilityChangedAuditor } from "./application/events/storage/asset-visibility-changed.handler.js";
import { PasswordChangedAuditor } from "./application/events/users/password-changed.handler.js";
import { UserCreatedAuditor } from "./application/events/users/user-created.handler.js";
import { UserStatusChangedAuditor } from "./application/events/users/user-status-changed.handler.js";
import { GetAuditEventsHandler } from "./application/queries/get-audit-events.handler.js";
import { AUDIT_EVENT_REPOSITORY } from "./domain/audit-event.repository.js";
import { AuditEventsController } from "./http/audit-events.controller.js";
import { AuditRetentionJob } from "./infrastructure/audit-retention.job.js";
import { PrismaAuditEventRepository } from "./infrastructure/prisma-audit-event.repository.js";

// Global so any context's repository can inject AUDIT_WRITER (the port in
// common/) for guaranteed rows without importing this module
@Global()
@Module({
  controllers: [
    AuditEventsController,
  ],
  providers: [
    PrismaAuditEventRepository,
    {
      provide: AUDIT_EVENT_REPOSITORY,
      useExisting: PrismaAuditEventRepository,
    },
    {
      provide: AUDIT_WRITER,
      useExisting: PrismaAuditEventRepository,
    },
    RecordAuditEventHandler,
    PurgeAuditEventsHandler,
    PostPublishedAuditor,
    OrderPlacedAuditor,
    ConfigUpdatedAuditor,
    LoginSucceededAuditor,
    LoginFailedAuditor,
    PostUnpublishedAuditor,
    PostDeletedAuditor,
    UserCreatedAuditor,
    UserStatusChangedAuditor,
    PasswordChangedAuditor,
    PasswordResetAuditor,
    AssetDeletedAuditor,
    OrderStatusChangedAuditor,
    SessionRevokedAuditor,
    SessionsRevokedAuditor,
    ConfigResetAuditor,
    OrderCancelledAuditor,
    OrderPaymentChangedAuditor,
    ProductDeletedAuditor,
    PostMovedAuditor,
    AssetVisibilityChangedAuditor,
    PagePublishedAuditor,
    PageUnpublishedAuditor,
    PageDeletedAuditor,
    GetAuditEventsHandler,
    AuditRetentionJob,
  ],
  exports: [
    AUDIT_WRITER,
  ],
})
export class AuditModule {}
