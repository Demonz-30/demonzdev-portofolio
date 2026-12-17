const isGitHubPages = process.env.GITHUB_PAGES === "true";
const basePath = isGitHubPages ? "/demonzdev-portofolio" : "";

const nextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  allowedDevOrigins: ["192.168.100.149", "localhost", "127.0.0.1"],
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
