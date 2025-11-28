import { configureStore } from "@reduxjs/toolkit";
import { todosApi } from "../features/todos/api/todos.api";
import { authApi } from "../features/auth/api/auth.api";
import authReducer from "../features/auth/slices/auth.slice";
import { workspacesApi } from "@/features/workspaces/api/workspaces.api";
import { projectsApi } from "@/features/projects/api/projects.api";
import { pagesApi } from "@/features/pages/api/pages.api";
import workspacesReducer from '@/features/workspaces/slices/workspaces.slice';
import projectsReducer from '@/features/projects/slices/projects.slice';
import pagesReducer from '@/features/pages/slices/pages.slice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    workspaces: workspacesReducer,
    projects: projectsReducer,
    pages: pagesReducer,
    [authApi.reducerPath]: authApi.reducer,
    [todosApi.reducerPath]: todosApi.reducer,
    [workspacesApi.reducerPath]: workspacesApi.reducer,
    [projectsApi.reducerPath]: projectsApi.reducer,
    [pagesApi.reducerPath]: pagesApi.reducer,
  },
  middleware: (getDefaultMiddleware) => {
    return getDefaultMiddleware()
      .concat(
        authApi.middleware,
      )
      .concat(
        todosApi.middleware
      )
      .concat(
        workspacesApi.middleware
      )
      .concat(
        projectsApi.middleware
      )
      .concat(
        pagesApi.middleware
      );
  }
})


export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;