import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

describe("App", () => {
  it("increments count correctly", async () => {
    const user = userEvent.setup();

    render(<App />);

    const button = screen.getByText("count is 0");

    await user.click(button);

    expect(button).toHaveTextContent("count is 1");
  });
});
