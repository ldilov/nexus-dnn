import { createElement, type ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { fetchLayout, type LayoutDefinition } from "../../../api/client";
import { getComponentRenderer } from "../../../layout/component_registry";
import { LayoutRenderer } from "../../../layout/layout_renderer";
import { useLayoutContext } from "../../../layout/layout_context";
import * as rendererStyles from "../../../layout/layout_renderer.css";
import { DeploymentDetailUI } from "../../deployments/detail/detail.ui";
import { ExtensionLayoutView } from "./layout.view";
import * as layoutStyles from "./layout.css";

vi.mock("../../../api/client", () => ({ fetchLayout: vi.fn() }));
vi.mock("../../../layout/component_registry", () => ({
  getComponentRenderer: vi.fn(),
}));
vi.mock("../../../components/layout/extension_custom_element", () => ({
  ExtensionCustomElement: ({ tag, props, children, elementRef }: {
    tag: string;
    props?: Record<string, unknown>;
    children?: ReactNode;
    elementRef?: (el: HTMLElement | null) => void;
  }) => createElement(tag, { ...props, ref: elementRef }, children),
}));
vi.mock("../../workflows/components/canvas/graph_view", () => ({
  GraphView: () => null,
}));
vi.mock("../../deployments/detail/artifacts/artifacts.view", () => ({
  ArtifactsView: () => null,
}));
vi.mock("../../deployments/detail/runs/runs.view", () => ({
  RunsView: () => null,
}));

const layout: LayoutDefinition = {
  id: "demo-layout",
  displayName: "Demo",
  root: {
    type: "demo-studio",
    props: { "data-view": "studio" },
    children: [{ type: "demo-child", props: { flavor: "mint" } }],
  },
};

beforeEach(() => {
  vi.mocked(fetchLayout).mockResolvedValue(layout);
  vi.mocked(getComponentRenderer).mockReturnValue(undefined);
});

afterEach(() => {
  cleanup();
  vi.resetAllMocks();
});

async function findRoot(container: HTMLElement): Promise<HTMLElement> {
  await waitFor(() => expect(container.querySelector("demo-studio")).not.toBeNull());
  return container.querySelector("demo-studio") as HTMLElement;
}

function NativeContextProbe() {
  const { deploymentId } = useLayoutContext();
  return <div data-testid="native-context">{deploymentId}</div>;
}

describe("Extension layout sizing contract", () => {
  it("keeps standalone layouts in viewport mode by default", async () => {
    const { container } = render(<ExtensionLayoutView layoutId={layout.id} />);
    const root = await findRoot(container);

    expect(root).toHaveAttribute("layout-sizing", "viewport");
    expect(root.parentElement?.className).toBe(rendererStyles.rendererRoot);
    expect(root.parentElement?.parentElement?.className).toBe(layoutStyles.container);
    expect(root).toHaveAttribute("data-view", "studio");
    expect(root).not.toHaveAttribute("deployment-id");
    expect(root.querySelector("demo-child")).not.toHaveAttribute("layout-sizing");
  });

  it("forwards explicit document sizing and preserves deployment attributes", async () => {
    const { container, rerender } = render(
      <ExtensionLayoutView layoutId={layout.id} deploymentId="dep-demo" sizing="document" />,
    );
    const root = await findRoot(container);

    expect(root).toHaveAttribute("layout-sizing", "document");
    expect(root.parentElement).toHaveClass(rendererStyles.documentRoot);
    expect(root.parentElement?.parentElement).toHaveClass(layoutStyles.documentContainer);
    expect(root).toHaveAttribute("deployment-id", "dep-demo");
    expect(root).toHaveAttribute("data-view", "studio");
    expect(root.querySelector("demo-child")).toHaveAttribute("flavor", "mint");
    expect(root.querySelector("demo-child")).not.toHaveAttribute("deployment-id");

    rerender(<ExtensionLayoutView layoutId={layout.id} deploymentId="dep-demo" />);
    expect(root).toHaveAttribute("layout-sizing", "viewport");
    expect(root.parentElement?.className).toBe(rendererStyles.rendererRoot);
    expect(root.parentElement?.parentElement?.className).toBe(layoutStyles.container);
  });

  it("mounts deployment Recipes in document mode and preserves them across tabs", async () => {
    const props = {
      deploymentId: "dep-demo",
      displayName: "Demo deployment",
      slug: "demo",
      moduleName: "Demo module",
      status: "idle" as const,
      statusLabel: "Ready",
      onTabChange: vi.fn(),
      onBack: vi.fn(),
      workflow: null,
      workflowLoading: false,
      nodeProgress: {},
      runId: null,
      extensionId: "demo",
      extensionLayout: {
        id: layout.id,
        display_name: "Demo",
        extension_id: "demo",
        placement: null,
        is_default: true,
      },
    };
    const { container, rerender } = render(<DeploymentDetailUI {...props} tab="recipe" />);
    const root = await findRoot(container);

    expect(root).toHaveAttribute("layout-sizing", "document");
    expect(root).toHaveAttribute("deployment-id", "dep-demo");
    rerender(<DeploymentDetailUI {...props} tab="settings" />);
    expect(container.querySelector("demo-studio")).toBe(root);
    expect(root.closest("[role='tabpanel']")).toHaveAttribute("hidden");
    expect(root).toHaveAttribute("layout-sizing", "document");
  });

  it("preserves native renderer props and deployment context", () => {
    const nativeLayout: LayoutDefinition = {
      ...layout,
      root: { type: "native-test", props: { flavor: "mint" } },
    };
    const nativeRenderer = vi.fn(() => <NativeContextProbe />);
    vi.mocked(getComponentRenderer).mockReturnValue(nativeRenderer);
    render(
      <LayoutRenderer
        layout={nativeLayout}
        rootAttrs={{ "deployment-id": "dep-native", flavor: "override" }}
        sizing="document"
      />,
    );

    expect(nativeRenderer).toHaveBeenCalledWith(nativeLayout.root, []);
    expect(nativeLayout.root.props).toEqual({ flavor: "mint" });
    expect(screen.getByTestId("native-context")).toHaveTextContent("dep-native");
  });
});
