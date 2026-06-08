import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "@/App";

describe("App", () => {
  it("renders the homepage hero content", () => {
    render(<App />);
    expect(screen.getByText("把大模型学习过程，")).toBeInTheDocument();
    expect(screen.getByText("查看学习体系")).toBeInTheDocument();
  });
});
