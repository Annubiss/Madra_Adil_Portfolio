import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("ro", "routes/home.tsx", { id: "home-ro" }),
  route("work/:slug", "routes/work.$slug.tsx"),
  route("ro/work/:slug", "routes/work.$slug.tsx", { id: "work-ro" }),
] satisfies RouteConfig;