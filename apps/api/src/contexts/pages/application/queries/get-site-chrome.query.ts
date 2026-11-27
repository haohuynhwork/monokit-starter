import { Query } from "@nestjs/cqrs";
import type { SiteChromeView } from "./page.view.js";

// The site header and footer blocks, from the default layout; empty lists
// when it has none (the site then shows its built-in footer)
export class GetSiteChromeQuery extends Query<SiteChromeView> {}
