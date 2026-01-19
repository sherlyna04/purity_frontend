import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import { describe, test, expect, beforeEach, vi } from "vitest";
import axios from "axios";
import ProfilePage from "./Profile";
import "@testing-library/jest-dom";

vi.mock("axios");

describe("ProfilePage Component", () => {
  const mockUser = {
    full_name: "Sherlyna Alfelia",
    email: "sherlyna@example.com",
    mobile_number: "08123456789",
    location: "Indonesia",
    bio: "Software Engineer in progress.",
  };

  beforeEach(() => {
    Storage.prototype.getItem = vi.fn(() => "mock-token-123");
    vi.clearAllMocks();
  });

  test("Menampilkan state loading saat pertama kali dimuat", () => {
    axios.get.mockReturnValue(new Promise(() => {}));
    
    render(<ProfilePage />);
    expect(screen.getByText(/Loading Profile.../i)).toBeInTheDocument();
  });

  test("Menampilkan data profil dengan benar setelah fetch sukses", async () => {
    axios.get.mockResolvedValueOnce({
      data: { data: mockUser },
    });

    render(<ProfilePage />);

    await waitFor(() => {
      expect(screen.getByText("Profile Information")).toBeInTheDocument();
    });

    const nameElements = screen.getAllByText(new RegExp(mockUser.full_name, "i"));
    expect(nameElements.length).toBeGreaterThanOrEqual(2); // Pastikan ketemu di kedua tempat
    expect(nameElements[0]).toBeInTheDocument();

    const emailElements = screen.getAllByText(new RegExp(mockUser.email, "i"));
    expect(emailElements.length).toBeGreaterThan(0);

    expect(screen.getByText(new RegExp(mockUser.location, "i"))).toBeInTheDocument();
    expect(screen.getByText(new RegExp(mockUser.bio, "i"))).toBeInTheDocument();
  });

  test("Menampilkan pesan error jika API gagal", async () => {
    axios.get.mockRejectedValueOnce(new Error("Internal Server Error"));

    render(<ProfilePage />);

    await waitFor(() => {
      expect(screen.getByText(/Gagal memuat data profil/i)).toBeInTheDocument();
      expect(screen.getByRole("button", { name: /Coba Lagi/i })).toBeInTheDocument();
    });
  });

  test("Memastikan elemen statis seperti 'Platform Settings' muncul", async () => {
    axios.get.mockResolvedValueOnce({
      data: { data: mockUser },
    });

    render(<ProfilePage />);

    await waitFor(() => {
      expect(screen.getByText(/Platform Settings/i)).toBeInTheDocument();
      expect(screen.getByText(/Email me when someone follows me/i)).toBeInTheDocument();
    });
  });

  test("Menampilkan daftar percakapan (Conversations) secara statis", async () => {
    axios.get.mockResolvedValueOnce({
      data: { data: mockUser },
    });

    render(<ProfilePage />);

    await waitFor(() => {
      expect(screen.getByText(/Conversations/i)).toBeInTheDocument();
      const convoNames = screen.getAllByText(/Esthera Jackson/i);
      expect(convoNames.length).toBe(4);
    });
  });
});