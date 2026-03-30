import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {},
  webpack: (config, { isServer }) => {
    // Force @react-pdf/renderer to use browser build (not Node.js build)
    config.resolve.alias = {
      ...config.resolve.alias,
      '@react-pdf/renderer$': require.resolve('@react-pdf/renderer/lib/react-pdf.browser.js'),
    };
    return config;
  },
};

export default nextConfig;
