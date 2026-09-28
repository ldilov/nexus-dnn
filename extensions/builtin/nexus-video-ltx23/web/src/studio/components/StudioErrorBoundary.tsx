import { Component, type ErrorInfo, type ReactNode } from "react";
import { STORAGE_KEY } from "../domain";
import * as s from "../studio.css";
import * as css from "./boundary.css";
import { Icon } from "./primitives";

interface StudioErrorBoundaryProps {
  children: ReactNode;
  onOpenLegacy: () => void;
}

interface StudioErrorBoundaryState {
  error: Error | null;
  resetFailed: boolean;
}

function clearStudioSettings(): boolean {
  try {
    globalThis.localStorage?.removeItem(STORAGE_KEY);
    return true;
  } catch {
    return false;
  }
}

/** Keeps a studio render crash from blanking the extension; offers a settings reset and the legacy form. */
export class StudioErrorBoundary extends Component<StudioErrorBoundaryProps, StudioErrorBoundaryState> {
  override state: StudioErrorBoundaryState = { error: null, resetFailed: false };

  static getDerivedStateFromError(error: unknown): Partial<StudioErrorBoundaryState> {
    return { error: error instanceof Error ? error : new Error(String(error)) };
  }

  override componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error("LTX-2.5 studio crashed", error, info.componentStack);
  }

  private reset = (): void => {
    if (clearStudioSettings()) this.setState({ error: null, resetFailed: false });
    else this.setState({ resetFailed: true });
  };

  override render(): ReactNode {
    const { error, resetFailed } = this.state;
    if (!error) return this.props.children;
    return (
      <div className={s.root}>
        <section className={css.card} role="alert" aria-labelledby="ltx25-studio-crash-title">
          <span className={s.eyebrow}>nexus.video.ltx23 · studio error</span>
          <h1 id="ltx25-studio-crash-title" className={css.title}>
            The LTX-2.5 studio stopped rendering
          </h1>
          <p className={css.body}>
            Something in the studio view failed, often a saved setting from an older version. Renders already
            running on the host are unaffected. Resetting clears the studio settings kept in this browser (prompt,
            length, output and advanced knobs) and reopens the studio.
          </p>
          <pre className={css.detail}>{error.message || error.name}</pre>
          {resetFailed ? (
            <p className={s.hint}>Browser storage is unavailable, so the settings could not be cleared.</p>
          ) : null}
          <div className={css.actions}>
            <button type="button" className={s.button.accent} onClick={this.reset}>
              <Icon name="restart_alt" />
              Reset studio settings
            </button>
            <button type="button" className={s.button.ghost} onClick={this.props.onOpenLegacy}>
              <Icon name="history" />
              Open legacy LTX-2.3 form
            </button>
          </div>
        </section>
      </div>
    );
  }
}
