import { Controller, Get, Req } from "@nestjs/common";
import type { NodeRequest as Request } from "@nestjs/platform-node";
import { Public } from "../common/http/guards/auth.decorators.js";
import { type ApiIndex, AppService } from "./app.service.js";

// GET / stays unprefixed (the healthcheck) and points at the prefixed api
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Public()
  @Get()
  index(@Req() req: Request): ApiIndex {
    // The configured public origin; else as reached (protocol and host
    // honour X-Forwarded-* from trusted proxies)
    const origin =
      process.env.PUBLIC_API_URL?.replace(/\/+$/, "") ||
      `${req.protocol}://${hostOf(req)}`;
    return this.appService.index(origin);
  }
}

// Host with port, as Express' req.host: X-Forwarded-Host when a trusted
// proxy forwarded the request (req.ips is then filled), else Host
function hostOf(req: Request): string | undefined {
  const forwarded = req.ips.length ? req.get("x-forwarded-host") : undefined;
  const host =
    (Array.isArray(forwarded) ? forwarded[0] : forwarded) ?? req.headers.host;
  return host?.split(",")[0]?.trim();
}
