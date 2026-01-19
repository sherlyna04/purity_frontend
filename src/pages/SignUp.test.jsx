import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import SignUp from "./SignUp";
import axios from "axios";
import { vi, describe, test, expect } from "vitest";

vi.mock("axios");

const renderWithRouter = (ui) => {
  return render(ui, { wrapper: BrowserRouter });
};

describe("SignUp Component", () => {
  test("menampilkan pesan error saat API pendaftaran gagal", async () => {
    const errorResponse = {
      response: {
        data: "The email has already been taken!"
      }
    };
    axios.post.mockRejectedValue(errorResponse);

    renderWithRouter(<SignUp />);

    fireEvent.change(screen.getByPlaceholderText(/Your full name/i), {
      target: { value: "Sherlyna Alfelia", name: "full_name" },
    });
    fireEvent.change(screen.getByPlaceholderText(/Your email address/i), {
      target: { value: "test@example.com", name: "email" },
    });
    fireEvent.change(screen.getByPlaceholderText(/Your password/i), {
      target: { value: "password123", name: "password" },
    });

    const signUpButton = screen.getByRole("button", { name: /SIGN UP/i });
    fireEvent.click(signUpButton);

    const errorMsg = await screen.findByText(/The email has already been taken/i);
    expect(errorMsg).toBeInTheDocument();
    expect(errorMsg).toHaveStyle({ color: "rgb(255, 0, 0)" });
  });
});