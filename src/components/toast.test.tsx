import { act, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createToastManager, ToastProvider, useToastManager } from "./toast";

type AddOptions = Parameters<ReturnType<typeof useToastManager>["add"]>[0];

function AddButton({ options }: { options: AddOptions }) {
  const toastManager = useToastManager();
  return (
    <button type="button" onClick={() => toastManager.add(options)}>
      Add
    </button>
  );
}

function renderWith(options: AddOptions) {
  render(
    <ToastProvider>
      <AddButton options={options} />
    </ToastProvider>,
  );
  return userEvent.click(screen.getByRole("button", { name: "Add" }));
}

describe("Toast", () => {
  it("shows the title and description", async () => {
    await renderWith({ title: "Saved", description: "Your changes are live" });
    expect(screen.getByText("Saved")).toBeVisible();
    expect(screen.getByText("Your changes are live")).toBeVisible();
  });

  it("leaves out the title when there isn't one", async () => {
    await renderWith({ description: "Copied" });
    expect(screen.getByText("Copied")).toBeVisible();
    expect(screen.queryByRole("heading")).not.toBeInTheDocument();
  });

  it("closes from its close button", async () => {
    await renderWith({ title: "Saved" });
    // Base UI hides the close button from assistive technology until the
    // stack is hovered or focused, so it isn't read out with every toast.
    expect(screen.queryByRole("button", { name: "Close" })).toBeNull();
    await userEvent.hover(screen.getByText("Saved"));
    await userEvent.click(screen.getByRole("button", { name: "Close" }));
    await waitFor(() =>
      expect(screen.queryByText("Saved")).not.toBeInTheDocument(),
    );
  });

  it("renders an action as a button", async () => {
    const onClick = vi.fn();
    await renderWith({
      title: "Message deleted",
      actionProps: { children: "Undo", onClick },
    });
    await userEvent.click(screen.getByRole("button", { name: "Undo" }));
    expect(onClick).toHaveBeenCalled();
  });

  it("marks the type for styling, and shows a spinner while loading", async () => {
    await renderWith({ title: "Uploading", type: "loading" });
    const toast = screen.getByRole("dialog", { name: "Uploading" });
    expect(toast).toHaveAttribute("data-type", "loading");
    expect(toast.querySelector("svg.animate-spin")).not.toBeNull();
  });

  it("takes toasts from a manager outside React", async () => {
    const toastManager = createToastManager();
    render(<ToastProvider toastManager={toastManager} />);
    act(() => {
      toastManager.add({ title: "Reconnected", type: "success" });
    });
    expect(await screen.findByText("Reconnected")).toBeVisible();
    expect(screen.getByRole("dialog", { name: "Reconnected" })).toHaveAttribute(
      "data-type",
      "success",
    );
  });

  it("goes from loading to success with promise()", async () => {
    const toastManager = createToastManager();
    render(<ToastProvider toastManager={toastManager} />);
    let resolve!: (value: string) => void;
    act(() => {
      void toastManager.promise(
        new Promise<string>((r) => {
          resolve = r;
        }),
        { loading: "Saving…", success: "Saved", error: "Failed" },
      );
    });
    expect(await screen.findByText("Saving…")).toBeVisible();
    await act(async () => resolve("ok"));
    expect(await screen.findByText("Saved")).toBeVisible();
    expect(screen.getByRole("dialog")).toHaveAttribute("data-type", "success");
  });
});
