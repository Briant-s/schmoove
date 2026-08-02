import { QueryClient, QueryCache } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  queryCache: new QueryCache({
    onError: (error) => {
      if (error instanceof Error && error.message === "REAUTH Required") {
        window.location.href = "/login";
      }
    },
  }),
});
