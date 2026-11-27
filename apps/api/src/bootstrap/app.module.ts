import { ApolloDriver, type ApolloDriverConfig } from "@nestjs/apollo";
import { Module } from "@nestjs/common";
import { APP_FILTER, APP_GUARD, APP_INTERCEPTOR } from "@nestjs/core";
import { CqrsModule } from "@nestjs/cqrs";
import { GraphQLModule } from "@nestjs/graphql";
import { ThrottlerModule } from "@nestjs/throttler";
import { DatabaseModule } from "@packages/nest";
import { graphqlWsConfig } from "../common/graphql/graphql-ws.js";
import { rateLimitOptions } from "../common/http/guards/rate-limit.js";
import { ApiThrottlerGuard } from "../common/http/guards/throttler.guard.js";
import { ApiExceptionFilter } from "../common/http/responses/api-exception.filter.js";
import { ResponseInterceptor } from "../common/http/responses/response.interceptor.js";
import { WebUrlsModule } from "../common/infrastructure/web-urls.module.js";
import { AuditModule } from "../contexts/audit/audit.module.js";
import { AuthModule } from "../contexts/auth/auth.module.js";
import { WsAuthenticator } from "../contexts/auth/graphql/ws-authenticator.js";
import { ConfigsModule } from "../contexts/configs/configs.module.js";
import { ContactModule } from "../contexts/contact/contact.module.js";
import { ContentModule } from "../contexts/content/content.module.js";
import { GeoModule } from "../contexts/geo/geo.module.js";
import { MailModule } from "../contexts/mail/mail.module.js";
import { NotificationsModule } from "../contexts/notifications/notifications.module.js";
import { PagesModule } from "../contexts/pages/pages.module.js";
import { PostsModule } from "../contexts/posts/posts.module.js";
import { ShopModule } from "../contexts/shop/shop.module.js";
import { StorageModule } from "../contexts/storage/storage.module.js";
import { SystemModule } from "../contexts/system/system.module.js";
import { UsersModule } from "../contexts/users/users.module.js";
import { AppController } from "./app.controller.js";
import { AppService } from "./app.service.js";

@Module({
  imports: [
    DatabaseModule,
    CqrsModule.forRoot(),
    ThrottlerModule.forRoot(rateLimitOptions),
    GraphQLModule.forRootAsync<ApolloDriverConfig>({
      driver: ApolloDriver,
      imports: [
        AuthModule,
      ],
      inject: [
        WsAuthenticator,
      ],
      useFactory: (ws: WsAuthenticator) =>
        graphqlWsConfig((params) => ws.authenticate(params)),
    }),
    AuditModule,
    WebUrlsModule,
    UsersModule,
    AuthModule,
    StorageModule,
    PostsModule,
    PagesModule,
    ContactModule,
    ContentModule,
    NotificationsModule,
    SystemModule,
    ConfigsModule,
    MailModule,
    GeoModule,
    ShopModule,
  ],
  controllers: [
    AppController,
  ],
  providers: [
    AppService,
    {
      provide: APP_GUARD,
      useClass: ApiThrottlerGuard,
    },
    {
      provide: APP_FILTER,
      useClass: ApiExceptionFilter,
    },
    {
      provide: APP_INTERCEPTOR,
      useClass: ResponseInterceptor,
    },
  ],
})
export class AppModule {}
