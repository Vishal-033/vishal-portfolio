import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap { return ["", "/projects", "/experience", "/blog", "/certificates", "/contact"].map((path) => ({ url: `https://vishal.dev${path}`, lastModified: new Date() })); }
