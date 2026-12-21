/** @type {import('next').NextConfig} */
const preview = process.env.PREVIEW_EXPORT === "1";

const nextConfig = {
  reactStrictMode: true,
  // PREVIEW_EXPORT=1 builds a static copy with relative asset paths (used for hosted previews).
  ...(preview && {
    output: "export",
    // Placeholder host, rewritten to relative paths after the build (next/font needs an absolute prefix).
    assetPrefix: "https://asset-prefix.invalid",
    images: { unoptimized: true },
    distDir: ".next-preview",
  }),
};

export default nextConfig;
