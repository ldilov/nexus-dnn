import { Component, type ErrorInfo, type ReactNode } from "react";

interface Props { children: ReactNode }
interface State { failed: boolean }

export class WorkspaceErrorBoundary extends Component<Props, State> {
  override state: State = { failed: false };

  static getDerivedStateFromError(): State { return { failed: true }; }

  override componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error("Editor workspace failed", error, info.componentStack);
  }

  override render(): ReactNode {
    if (!this.state.failed) return this.props.children;
    return (
      <div role="alert" style={{ padding: "var(--d-6, 24px)" }}>
        <p>The editor could not display this project. Saved projects and source videos are preserved.</p>
        <button type="button" onClick={() => this.setState({ failed: false })}>Reopen editor</button>
      </div>
    );
  }
}
