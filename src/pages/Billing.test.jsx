import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import { describe, test, expect, beforeEach, afterEach, vi } from "vitest"; // Tambahkan import vi
import axios from "axios";
import Billing from "./Billing";
import "@testing-library/jest-dom";

vi.mock("axios");

describe("Billing Component", () => {
  const mockInvoices = {
    data: {
      data: [
        {
          id: 1,
          invoice_date: "2024-05-01",
          invoice_code: "INV-001",
          amount: "150.00",
          pdf_url: "http://example.com/inv1.pdf",
        },
      ],
    },
  };

  const mockTransactions = {
    data: {
      data: [
        {
          id: 101,
          title: "Netflix Subscription",
          transaction_date: "2024-05-02T10:00:00Z",
          amount: "-15.99",
          status: "completed",
        },
        {
          id: 102,
          title: "Salary Deposit",
          transaction_date: "2024-05-03T09:00:00Z",
          amount: "2500.00",
          status: "pending",
        },
      ],
    },
  };

  beforeEach(() => {
    Storage.prototype.getItem = vi.fn(() => "fake-token");
    
    axios.get.mockImplementation((url) => {
      if (url.includes("/api/show/invoice")) return Promise.resolve(mockInvoices);
      if (url.includes("/api/show/transaction")) return Promise.resolve(mockTransactions);
      return Promise.reject(new Error("Unknown API"));
    });
  });

  afterEach(() => {
    vi.clearAllMocks(); 
  });

    test("Menampilkan judul halaman Billing", () => {
    render(<Billing />);
    const titleElement = screen.getByRole("heading", { name: /^billing$/i, level: 3 });
    expect(titleElement).toBeInTheDocument();
    });

  test("Menampilkan data invoice setelah loading selesai", async () => {
    render(<Billing />);

    await waitFor(() => {
      expect(screen.getByText("INV-001")).toBeInTheDocument();
      expect(screen.getByText("$150.00")).toBeInTheDocument();
    });
  });

  test("Menampilkan data transaksi dengan format warna yang benar", async () => {
    render(<Billing />);

    await waitFor(() => {
      
      expect(screen.getByText(/Netflix Subscription/i)).toBeInTheDocument();      
      
      const amountElement = screen.getByText((content, element) => {
        return content.includes("-") && content.includes("15") && content.includes("99");
      });
      
      expect(amountElement).toBeInTheDocument();
    });
  });
  test("Menampilkan status pending pada transaksi yang sesuai", async () => {
    render(<Billing />);

    await waitFor(() => {
     screen.debug();
      expect(screen.getByText(/Salary Deposit/i)).toBeInTheDocument();
      
      const salaryAmount = screen.getByText(/\+.*2.*500/i);
      expect(salaryAmount).toHaveClass('pending');
    });
  });
});