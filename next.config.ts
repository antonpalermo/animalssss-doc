import { createMDX } from "fumadocs-mdx/next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

/** @type {import('next').NextConfig} */
const config = {
    reactStrictMode: true
};

const withMDX = createMDX({
    // customize the config file path
    // configPath: "source.config.ts"
});

export default withMDX(config);

initOpenNextCloudflareForDev();
