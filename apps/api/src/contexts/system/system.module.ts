import { Module } from "@nestjs/common";
import { HealthController } from "./http/health.controller.js";
import { HealthChecks } from "./infrastructure/health.checks.js";

// The service itself, not the business: /health (liveness, readiness)
@Module({
  controllers: [
    HealthController,
  ],
  providers: [
    HealthChecks,
  ],
})
export class SystemModule {}
