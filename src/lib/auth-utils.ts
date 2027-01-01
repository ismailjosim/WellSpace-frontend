// Define route configurations for different user roles
// exact: ["/my-profile",'settings']
// patterns:["/^|/dashboard/","route sharing with /dashboard/* /dashboard/analytics, /dashboard/settings/profile"]

export type UserRole =
  | "SUPER_ADMIN"
  | "ADMIN"
  | "DOCTOR"
  | "PATIENT"
  | "SHOP_MANAGER"
  | "SHOP_ASSISTANT";

export type RouteConfig = {
  exact: string[];
  patterns: RegExp[];
};

export const authRoutes = [
  "/login",
  "/register",
  "/forgot-password",
  "/forget-passoword",
];

export const commonProtectedRoutes: RouteConfig = {
  exact: ["/my-profile", "/settings", "/change-password", "/reset-password"],
  patterns: [/^\/notifications/, /^\/consultation\/room/],
};

export const doctorProtectedRoutes: RouteConfig = {
  exact: [], // exact match routes for example: '/assistants'
  patterns: [/^\/doctor/],
};

export const adminProtectedRoutes: RouteConfig = {
  exact: [],
  patterns: [/^\/admin/],
};
export const patientProtectedRoutes: RouteConfig = {
  exact: [],
  patterns: [/^\/dashboard/],
};
export const shopProtectedRoutes: RouteConfig = {
  exact: [],
  patterns: [/^\/shop/],
};

export const isAuthRoute = (path: string) => {
  return authRoutes.some((route) => path.startsWith(route)); //* Use startsWith for prefix matching for example /login, /login/step2
};

export const isRouteMatches = (path: string, routes: RouteConfig): boolean => {
  //* Check exact matches then it will return the true
  if (routes.exact.includes(path)) {
    return true;
  }

  // * Check pattern matches
  return routes.patterns.some((pattern: RegExp) => pattern.test(path));
  //* example if the path === /dashboard/my-appointments => matches /^\/dashboard/ => true
};
export const getRouteOwner = (
  path: string,
): "ADMIN" | "DOCTOR" | "PATIENT" | "SHOP" | "COMMON" | null => {
  if (isRouteMatches(path, doctorProtectedRoutes)) {
    return "DOCTOR";
  }
  if (isRouteMatches(path, adminProtectedRoutes)) {
    return "ADMIN";
  }
  if (isRouteMatches(path, patientProtectedRoutes)) {
    return "PATIENT";
  }
  if (isRouteMatches(path, shopProtectedRoutes)) {
    return "SHOP";
  }

  if (isRouteMatches(path, commonProtectedRoutes)) {
    return "COMMON";
  }
  return null;
};
export const getDefaultDashboardRoutes = (role: UserRole | string) => {
  const normalized = (role || "").toString().toUpperCase();
  switch (normalized) {
    case "SUPER_ADMIN":
    case "SUPERADMIN":
    case "ADMIN":
      return "/admin/dashboard";
    case "DOCTOR":
      return "/doctor/dashboard";
    case "PATIENT":
      return "/dashboard";
    case "SHOP_MANAGER":
    case "SHOP_ASSISTANT":
      return "/shop/dashboard";
    default:
      return "/";
  }
};
export const isValidRedirectForRole = (
  redirectPath: string,
  role: UserRole | string,
): boolean => {
  const routeOwner = getRouteOwner(redirectPath);

  if (routeOwner === null || routeOwner === "COMMON") {
    return true;
  }

  const normalized = (role || "").toString().toUpperCase();
  if (
    routeOwner === "ADMIN" &&
    (normalized === "ADMIN" ||
      normalized === "SUPER_ADMIN" ||
      normalized === "SUPERADMIN")
  ) {
    return true;
  }

  if (
    routeOwner === "SHOP" &&
    (normalized === "SHOP_MANAGER" || normalized === "SHOP_ASSISTANT")
  ) {
    return true;
  }

  if (routeOwner === normalized) {
    return true;
  }

  return false;
};
