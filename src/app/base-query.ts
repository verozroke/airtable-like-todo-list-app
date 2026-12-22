import { type BaseQueryFn, fetchBaseQuery, type FetchArgs, type FetchBaseQueryError } from "@reduxjs/toolkit/query/react";
import type { RootState } from "./store";

/** Static demo: the same requests are answered in the browser by src/demo/server.ts. */
export const DEMO = import.meta.env.VITE_DEMO === "true";

type Query = BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError>;

const apiQuery: Query = fetchBaseQuery({
  baseUrl: import.meta.env.VITE_API_URL ?? "http://localhost:3000",
  prepareHeaders(headers, { getState }) {
    const token = (getState() as RootState).auth.token;
    if (token) headers.set("Authorization", `Bearer ${token}`);
    return headers;
  },
});

const demoQuery: Query = async (args, { getState }) => {
  const { handle } = await import("../demo/server");
  const { url, method = "GET", body } = typeof args === "string" ? { url: args } : args;
  await new Promise((resolve) => setTimeout(resolve, 80));
  return handle(method, url, body, (getState() as RootState).auth.token);
};

/** One base query for every API slice. */
export const baseQuery: Query = import.meta.env.VITE_DEMO === "true" ? demoQuery : apiQuery;

/** Message the server put into its answer, or the fallback. */
export function errorMessage(error: unknown, fallback: string): string {
  const data = (error as { data?: { message?: unknown } } | undefined)?.data;
  return typeof data?.message === "string" ? data.message : fallback;
}
