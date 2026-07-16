import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://furqanahmadbasra.vercel.app";

  // Define your static routes based on the folders in your app directory
  const routes = ["", "/about", "/projects", "/contact", "/work", "/lab"];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "" ? 1.0 : 0.8,
  }));
}
