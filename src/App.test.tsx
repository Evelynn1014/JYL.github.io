import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "@/App";

describe("App", () => {
  it("renders the homepage hero content", () => {
    render(<App />);
    expect(screen.getByText("大模型方向学习与项目整理")).toBeInTheDocument();
    expect(screen.getByText("查看项目与证据")).toBeInTheDocument();
  });
});
