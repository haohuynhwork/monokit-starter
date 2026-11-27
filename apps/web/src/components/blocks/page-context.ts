import { createContext } from "react";
import type { BlockData } from "@/lib/site/public-api";

// The page's data blocks' data (read with the page) and its id (for the
// contact form)
export const PageContext = createContext<{
  pageId: string;
  blockData: BlockData;
}>({
  pageId: "",
  blockData: {},
});
