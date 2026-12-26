// Loads every markdown file in /content.
const files = import.meta.glob("/content/*.md", { eager: true });

const all = Object.entries(files).map(([path, file]) => {
  const slug = path.split("/").pop().replace(".md", "");
  return {
    slug,
    url: slug === "home" ? "/" : `/${slug}/`,
    title: file.frontmatter.title,
    order: file.frontmatter.order,
    Content: file.Content,
    // true once there's anything outside of <!-- comments -->
    filled: file.rawContent().replace(/<!--[\s\S]*?-->/g, "").trim() !== "",
  };
});

export const getContent = (slug) => all.find((c) => c.slug === slug);

// Files with an "order" are pages. Empty ones are left off the site.
export const pages = all
  .filter((c) => c.order && c.filled)
  .sort((a, b) => a.order - b.order);
