import type { SWRConfiguration } from "swr";
import { isRunGone } from "./run_recovery";

export const POLL_RETRY_MS = 5000;

/** Steady retry: the default backoff grows to half an hour, long after a restarted host is back. */
export const retryPoll: NonNullable<SWRConfiguration["onErrorRetry"]> = (error, _key, _config, revalidate, opts) => {
  if (isRunGone(error)) {
    return;
  }
  setTimeout(() => void revalidate(opts), POLL_RETRY_MS);
};
