import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import { describe, test, expect, vi, beforeEach } from "vitest";
import axios from "axios";
import Tables from "./Tables";
import "@testing-library/jest-dom";

vi.mock("axios");

describe("Tables Component", () => {
  const mockProjects = [
    {
      id: 1,
      project_name: "AI Platform",
      project_image_url: "https://example.com/ai.png",
      budget: 50000,
      completion_percentage: 80,
    },
    {
      id: 2,
      project_name: "Web Redesign",
      project_image_url: null,
      budget: null,
      completion_percentage: 100,
    },
  ];

  beforeEach(() => {
    vi.clearAllMocks();
  });

  test("Menampilkan tabel Authors dengan data statis", () => {
    axios.get.mockResolvedValueOnce({ data: { data: [] } });

    render(<Tables />);
    expect(screen.getByText("Authors Table")).toBeInTheDocument();

    expect(screen.getByText("Esthera Jackson")).toBeInTheDocument();
    expect(screen.getByText("esthera@simmmple.com")).toBeInTheDocument();
    const managerElements = screen.getAllByText("Manager");
    expect(managerElements.length).toBeGreaterThan(0); 


    expect(managerElements).toHaveLength(2);    
    
    const onlineBadges = screen.getAllByText(/Online/i);
    expect(onlineBadges.length).toBeGreaterThan(0);
  });

  test("Menampilkan state loading pada tabel Projects", () => {
    axios.get.mockReturnValue(new Promise(() => {}));

    render(<Tables />);
    expect(screen.getByText("Loading Projects...")).toBeInTheDocument();
  });

  test("Menampilkan data proyek dinamis setelah fetch sukses", async () => {
    axios.get.mockResolvedValueOnce({
      data: { data: mockProjects },
    });

    render(<Tables />);

    await waitFor(() => {
      expect(screen.getByText("AI Platform")).toBeInTheDocument();
    });

    expect(screen.getByText("$50,000.00")).toBeInTheDocument();
    
    expect(screen.getAllByText("Not set")).toHaveLength(2);
    expect(screen.getByText("80%")).toBeInTheDocument();
    const webRedesignRow = screen.getByText("Web Redesign").closest("tr");
    expect(webRedesignRow).toHaveTextContent("100%");   
    
    const projectRows = screen.getAllByRole("row");    expect(screen.getByAltText("logo")).toBeInTheDocument();
  });

  test("Menampilkan data Projects statis (Section bawah)", () => {
    axios.get.mockResolvedValueOnce({ data: { data: [] } });

    render(<Tables />);

    expect(screen.getByText(/30 done/i)).toBeInTheDocument();
    
    expect(screen.getByText("Chakra Soft UI Version")).toBeInTheDocument();
    expect(screen.getByText("$14,000")).toBeInTheDocument();
  });

  test("Menangani error saat fetch projects gagal", async () => {
    const consoleSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    axios.get.mockRejectedValueOnce(new Error("Network Error"));

    render(<Tables />);

    await waitFor(() => {
      expect(screen.queryByText("Loading Projects...")).not.toBeInTheDocument();
      expect(consoleSpy).toHaveBeenCalledWith("Error fetching projects:", expect.any(Error));
    });

    consoleSpy.mockRestore();
  });
});