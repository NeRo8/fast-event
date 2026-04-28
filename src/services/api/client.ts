import { MutationCache, QueryCache, QueryClient } from "@tanstack/react-query";
import axios from "axios";

import { useAuthStore } from "@/src/store/AuthStore";
import { errorHandler } from "./error";

const client = axios.create({
  baseURL: `${process.env.EXPO_PUBLIC_API_URL}/api`,
});

client.interceptors.request.use((config) => {
  const accessToken = useAuthStore.getState().accessToken;

  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }

  return config;
});

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 3,
      gcTime: 1000 * 60 * 30,
      refetchOnWindowFocus: false,
      refetchOnMount: false,
      retry: 1,
    },
    mutations: {
      retry: 0,
    },
  },
  queryCache: new QueryCache({
    onError: (error) => {
      errorHandler.handle(error);
    },
  }),
  mutationCache: new MutationCache({
    onError: (error) => {
      errorHandler.handle(error);
    },
  }),
});

export default client;
