import { createFileRoute } from "@tanstack/react-router";
import { Home } from "../pages/Home";
import { pageHead } from "../utils/seo";
export const Route = createFileRoute("/")({
  head: () => pageHead("Good finds. Better everyday.", "Discover NEXORA’s thoughtfully curated fashion, electronics, accessories and home essentials. A premium frontend shopping demonstration."),
  component: Home,
});
