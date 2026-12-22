// Hub metadata/schema live in page.js, not here: this layout also wraps
// /ai-solutions/[slug], so hub FAQ/Service schema here would leak onto
// every inner page. Inner pages use [slug]/layout.js via the same helper.
export default function AiSolutionsLayout({ children }) {
  return children;
}
