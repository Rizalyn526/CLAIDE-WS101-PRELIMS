import { useEffect, useRef, useState } from "react";
import type { FetchState } from "../types/api";


export function useFetch<T>(url: string | null): FetchState<T> {
  const [state, setState] = useState<FetchState<T>>({ status: "idle" });
  const controllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (!url) {
      setState({ status: "idle" });
      return;
    }

    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;

    setState({ status: "loading" });

    fetch(url, { signal: controller.signal })
      .then(async (res) => {
        if (!res.ok) {
          throw new Error(`Request failed: ${res.status} ${res.statusText}`);
        }
        return (await res.json()) as T;
      })
      .then((data) => {
        setState({ status: "success", data });
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === "AbortError") {
          return; // superseded by a newer request, ignore
        }
        const message = err instanceof Error ? err.message : "Unknown error";
        setState({ status: "error", error: message });
      });

    return () => {
      controller.abort();
    };
  }, [url]);

  return state;
}
