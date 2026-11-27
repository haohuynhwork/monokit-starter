import { Module } from "@nestjs/common";
import { CqrsModule } from "@nestjs/cqrs";
import { DatabaseModule } from "@packages/nest";
import { WebUrlsModule } from "../common/infrastructure/web-urls.module.js";
import { AuditModule } from "../contexts/audit/audit.module.js";
import { ConfigsModule } from "../contexts/configs/configs.module.js";
import { GeoModule } from "../contexts/geo/geo.module.js";
import { PagesModule } from "../contexts/pages/pages.module.js";
import { PostsModule } from "../contexts/posts/posts.module.js";
import { ShopModule } from "../contexts/shop/shop.module.js";
import { StorageModule } from "../contexts/storage/storage.module.js";
import { UsersModule } from "../contexts/users/users.module.js";

// Just what seeding needs: no http, no auth (so no JWT_SECRET)
@Module({
  imports: [
    DatabaseModule,
    CqrsModule.forRoot(),
    AuditModule,
    WebUrlsModule,
    UsersModule,
    StorageModule,
    ConfigsModule,
    GeoModule,
    ShopModule,
    PostsModule,
    PagesModule,
  ],
})
export class SeedModule {}
