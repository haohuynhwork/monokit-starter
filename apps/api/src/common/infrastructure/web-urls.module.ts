import { Global, Module } from "@nestjs/common";
import { WEB_URLS } from "../application/ports/web-urls.js";
import { envWebUrls } from "./web-path.js";

// Global so any context's handlers can inject WEB_URLS
@Global()
@Module({
  providers: [
    {
      provide: WEB_URLS,
      useValue: envWebUrls,
    },
  ],
  exports: [
    WEB_URLS,
  ],
})
export class WebUrlsModule {}
