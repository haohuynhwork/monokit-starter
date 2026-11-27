import { type IQueryHandler, QueryBus, QueryHandler } from "@nestjs/cqrs";
import { type Db, InjectDb } from "@packages/nest";
import { ResolveContentUrlsQuery } from "../../../storage/application/queries/resolve-content-urls.query.js";
import { type Block, sanitizeBlocks } from "../../domain/block-types.js";
import { checkLayoutSettings } from "../../domain/page-layout.js";
import { GetSiteChromeQuery } from "./get-site-chrome.query.js";
import type { SiteChromeView } from "./page.view.js";

@QueryHandler(GetSiteChromeQuery)
export class GetSiteChromeHandler implements IQueryHandler<GetSiteChromeQuery> {
  constructor(
    @InjectDb() private readonly db: Db,
    private readonly queries: QueryBus,
  ) {}

  async execute(): Promise<SiteChromeView> {
    const row = await this.db.orm.public.PageLayout.select("settings")
      .where((l) => l.deletedAt.isNull())
      .where({
        isDefault: true,
      })
      .first();
    const settings = row ? checkLayoutSettings(row.settings) : null;
    const header = settings?.headerBlocks ?? [];
    const footer = settings?.footerBlocks ?? [];
    // Rich text's 'serve/<key>' references as file URLs, in one lookup
    const htmls: string[] = [];
    for (const blocks of [
      header,
      footer,
    ]) {
      sanitizeBlocks(blocks, (html) => {
        htmls.push(html);
        return html;
      });
    }
    const resolved = htmls.length
      ? await this.queries.execute(new ResolveContentUrlsQuery(htmls))
      : [];
    let i = 0;
    const withUrls = (blocks: Block[]) =>
      sanitizeBlocks(blocks, () => resolved[i++]!);
    return {
      headerBlocks: withUrls(header),
      footerBlocks: withUrls(footer),
    };
  }
}
