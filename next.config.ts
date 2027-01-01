import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
    // Allow production verification without overwriting a running dev server.
    distDir: process.env.PORTFOLIO_BUILD_DIR || '.next',
};

export default nextConfig;
