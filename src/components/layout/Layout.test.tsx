import { screen, waitFor } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { MemoryRouter } from "react-router-dom";
import { Layout } from "./Layout";
import { renderWithProviders } from "../../test/utils";

describe("Layout", () => {
  it("should render header correctly", async () => {
    renderWithProviders(
      <MemoryRouter>
        <Layout />
      </MemoryRouter>
    );

    waitFor(() => {
      expect(screen.queryByText("hh .FE")).toBeInTheDocument();
    });
    waitFor(() => {
      expect(screen.queryByText("Вакансии FE")).toBeInTheDocument();
    });
    waitFor(() => {
      expect(screen.queryByText("Обо мне")).toBeInTheDocument();
    });
  });
});
