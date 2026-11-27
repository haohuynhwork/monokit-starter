// Where the web app is reachable, for links handed out by the api (reset
// mails, file URLs). Implemented in common/infrastructure from
// PUBLIC_WEB_URL and provided globally by WebUrlsModule.
export interface WebUrls {
  // The web app's URL for links in emails, e.g. https://example.com/my-cms;
  // null without an origin
  webUrl(): string | null;
  // '/serve/a.png' -> '/my-cms/serve/a.png'
  webPath(path: string): string;
}

export const WEB_URLS = Symbol("WEB_URLS");
