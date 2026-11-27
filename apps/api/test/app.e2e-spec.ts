import { INestApplication } from "@nestjs/common";
import { NodeAdapter } from "@nestjs/platform-node";
import { Test, TestingModule } from "@nestjs/testing";
import request from "supertest";
import { App } from "supertest/types.js";
import { AppModule } from "../src/bootstrap/app.module.js";

describe("AppController (e2e)", () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [
        AppModule,
      ],
    }).compile();

    app = moduleFixture.createNestApplication(new NodeAdapter());
    await app.init();
  });

  it("/ (GET)", () => {
    return request(app.getHttpServer())
      .get("/")
      .expect(200)
      .expect((res) => {
        expect(res.body.data.api).toMatch(/^https?:\/\/[^/]+(\/|$)/);
      });
  });

  afterEach(async () => {
    await app.close();
  });
});
