import createMDX from "@next/mdx";

const withMDX = createMDX({
  extension: /\.mdx?$/,
});

const nextConfig = {
  pageExtensions: ["js", "jsx", "ts", "tsx", "md", "mdx"],
  async redirects() {
    const guides = [
      "markdown-basics",
      "flowchart",
      "sequence-diagram",
      "er-diagram",
      "state-diagram",
      "gantt",
      "git-graph",
      "pie-chart",
      "mindmap",
      "timeline",
    ];

    return guides.map((guide, index) => ({
      source: `/kb/markdown-mermaid/${guide}`,
      destination: `/kb/markdown-mermaid/${String(index + 1).padStart(2, "0")}-${guide}`,
      permanent: true,
    }));
  },
};

export default withMDX(nextConfig);