import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { describe, test, expect, vi, beforeEach } from "vitest";
import { BrowserRouter } from "react-router-dom";
import axios from "axios";
import SignIn from "./SignIn";
import "@testing-library/jest-dom";

vi.mock("axios");
const mockedUsedNavigate = vi.fn();
vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual("react-router-dom");
  return {
    ...actual,
    useNavigate: () => mockedUsedNavigate,
  };
});

describe("SignIn Component", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
  });

  const renderComponent = () =>
    render(
      <BrowserRouter>
        <SignIn onLogin={vi.fn()} />
      </BrowserRouter>
    );

  test("Menampilkan elemen form login dengan benar", () => {
    renderComponent();
    expect(screen.getByText(/Welcome Back/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Your email address/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Your password/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /SIGN IN/i })).toBeInTheDocument();
  });

  test("Mengupdate nilai input saat pengguna mengetik", () => {
    renderComponent();
    const emailInput = screen.getByPlaceholderText(/Your email address/i);
    const passwordInput = screen.getByPlaceholderText(/Your password/i);

    fireEvent.change(emailInput, { target: { value: "user@example.com" } });
    fireEvent.change(passwordInput, { target: { value: "password123" } });

    expect(emailInput.value).toBe("user@example.com");
    expect(passwordInput.value).toBe("password123");
  });

  test("Berhasil login, simpan token, dan arahkan ke dashboard", async () => {
    const mockResponse = {
      data: {
        access_token: "fake-token-123",
        user: { name: "Sherlyna" }
      }
    };
    axios.post.mockResolvedValueOnce(mockResponse);

    renderComponent();

    fireEvent.change(screen.getByPlaceholderText(/Your email address/i), {
      target: { value: "test@example.com" },
    });
    fireEvent.change(screen.getByPlaceholderText(/Your password/i), {
      target: { value: "secret123" },
    });
    
    fireEvent.click(screen.getByRole("button", { name: /SIGN IN/i }));

    await waitFor(() => {
      expect(axios.post).toHaveBeenCalledWith("http://localhost:8000/api/login", {
        email: "test@example.com",
        password: "secret123",
      });

      expect(localStorage.getItem("token")).toBe("fake-token-123");
      
      expect(mockedUsedNavigate).toHaveBeenCalledWith("/dashboard");
    });
  });

  test("Menampilkan error (alert) saat login gagal", async () => {
    const errorMessage = "Invalid credentials";
    axios.post.mockRejectedValueOnce({
      response: { data: { message: errorMessage } }
    });

    const alertMock = vi.spyOn(window, "alert").mockImplementation(() => {});

    renderComponent();

    fireEvent.click(screen.getByRole("button", { name: /SIGN IN/i }));

    await waitFor(() => {
      expect(alertMock).toHaveBeenCalledWith(errorMessage);
    });
    
    alertMock.mockRestore();
  });
});