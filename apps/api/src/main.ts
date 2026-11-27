import { NestFactory } from "@nestjs/core";
import {
  type NestNodeApplication,
  NodeAdapter,
  type NodeRequest,
  type NodeResponse,
} from "@nestjs/platform-node";
import cookieParser from "cookie-parser";
import { AppModule } from "./bootstrap/app.module.js";
import { API_PREFIX } from "./common/http/setup/api-prefix.js";
import { setupSwagger } from "./common/http/setup/swagger.js";

async function bootstrap() {
  // req.ip is the visitor: X-Forwarded-For is believed only from these
  // addresses (the web server, a reverse proxy). Default: loopback and
  // private networks (host dev, the compose network). Rate limits key on it.
  const app = await NestFactory.create<NestNodeApplication>(
    AppModule,
    new NodeAdapter({
      trustProxy: process.env.TRUST_PROXY || "loopback, uniquelocal",
    }),
  );
  // Runs onApplicationShutdown (closes the db pool) on SIGTERM/SIGINT
  app.enableShutdownHooks();
  // req.cookies, for the auth cookies
  app.use(cookieParser());
  // GET / also answers at the prefix (/api, /api/), so clients that only
  // know the prefixed base URL can read it too
  app.use((req: NodeRequest, _res: NodeResponse, next: () => void) => {
    if (req.path === API_PREFIX || req.path === `${API_PREFIX}/`) {
      req.url = `/${(req.url ?? "").slice(req.path.length)}`;
    }
    next();
  });
  app.setGlobalPrefix(API_PREFIX, {
    exclude: [
      "/",
    ],
  });
  setupSwagger(app);
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
