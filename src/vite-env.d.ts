/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Address of the API server, http://localhost:3000 by default. */
  readonly VITE_API_URL?: string
  /** "true" builds the static demo that needs no server. */
  readonly VITE_DEMO?: string
  /** "true" keeps the route after "#", for hosting without rewrites. */
  readonly VITE_HASH_ROUTER?: string
}
