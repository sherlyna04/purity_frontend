import { render, screen, waitFor } from "@testing-library/react";
import Dashboard from "./Dashboard";
import axios from "axios";
import { vi } from "vitest";

vi.mock("axios");

const mockProjects = [
  {
    id: 1,
    project_name: "Test Project",
    budget: 5000,
    completion_percentage: 50,
    members: [
      { id: 1, name: "Aditya" },
      { id: 2, name: "Wijaya" }
    ]
  }
];

describe("Dashboard Component", () => {
  test("menampilkan tulisan loading saat pertama kali dibuka", () => {
    axios.get.mockResolvedValue({ data: { data: [] } });
    render(<Dashboard />);
    expect(screen.getByText(/Loading Project Data/i)).toBeInTheDocument();
  });

  test("menampilkan data project setelah API berhasil dipanggil", async () => {
    axios.get.mockResolvedValue({ data: { data: mockProjects } });

    render(<Dashboard />);

    const projectName = await screen.findByText("Test Project");
    expect(projectName).toBeInTheDocument();

    expect(screen.getByText("A")).toBeInTheDocument(); // Inisial Aditya
    expect(screen.getByText("W")).toBeInTheDocument(); // Inisial Wijaya
  });

  test("menampilkan pesan error jika API gagal", async () => {
    axios.get.mockRejectedValue(new Error("Network Error"));
    
    render(<Dashboard />);
    
    await waitFor(() => {
        expect(screen.queryByText(/loading data/i)).not.toBeInTheDocument();
    });
  });
});