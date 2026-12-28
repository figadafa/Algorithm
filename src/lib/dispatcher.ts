// src/lib/dispatcher.ts
// Fungsi murni untuk menerjemahkan payload notifikasi menjadi navigasi.
// Tidak ada side effect selain memanggil router yang diberikan pemanggil.
import type { Href, ImperativeRouter } from "expo-router";

export interface NotificationData {
  screen?: string;
  params?: Record<string, string>;
}
const STATIC_ROUTES = [
  "/",
  "/learn",
  "/achievement",
  "/profile",
  "/helpdemo",
  "/push",
  "/local",
] as const;

type StaticRoute = (typeof STATIC_ROUTES)[number];

const STATIC_ROUTE_SET: ReadonlySet<string> = new Set<string>(STATIC_ROUTES);

const COURSE_ROUTE = /^\/course\/([A-Za-z0-9_-]+)$/;

export function isAllowedRoute(screen: unknown): screen is Href {
  if (typeof screen !== "string") return false;
  return STATIC_ROUTE_SET.has(screen) || COURSE_ROUTE.test(screen);
}

function isStaticRoute(screen: string): screen is StaticRoute {
  return STATIC_ROUTE_SET.has(screen);
}

function readParams(value: unknown): Record<string, string> | undefined {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return undefined;
  }

  const result: Record<string, string> = {};
  for (const [key, item] of Object.entries(value)) {
    if (typeof item === "string") result[key] = item;
  }
  return Object.keys(result).length > 0 ? result : undefined;
}

function normalize(data: unknown): NotificationData {
  if (typeof data !== "object" || data === null) return {};
  const raw = data as Record<string, unknown>;
  return {
    screen: typeof raw.screen === "string" ? raw.screen : undefined,
    params: readParams(raw.params),
  };
}

function appendParams(
  route: StaticRoute,
  params?: Record<string, string>,
): Href {
  if (!params) return route;
  const query = new URLSearchParams(params).toString();
  return query ? `${route}?${query}` : route;
}

export function routeToMissionScreen(
  data: unknown,
  router: ImperativeRouter,
): void {
  const { screen, params } = normalize(data);

  if (!isAllowedRoute(screen)) {
    router.push("/");
    return;
  }

  // isAllowedRoute menjamin string, tetapi jaga-jaga kalau tipe berubah.
  if (typeof screen !== "string") {
    router.push("/");
    return;
  }

  const course = COURSE_ROUTE.exec(screen);
  if (course) {
    router.push({
      pathname: "/course/[id]",
      params: { id: course[1], ...params },
    });
    return;
  }

  if (isStaticRoute(screen)) {
    router.push(appendParams(screen, params));
    return;
  }

  router.push("/");
}
