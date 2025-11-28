// hooks.ts — типизированные хуки для Redux
import { type TypedUseSelectorHook, useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "./store";

// типизированная версия useDispatch
export const useAppDispatch = () => useDispatch<AppDispatch>();

// типизированная версия useSelector
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;