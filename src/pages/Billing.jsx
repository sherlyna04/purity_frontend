import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Billing.css";

function TransactionItem({ icon, color, title, time, amount, isPending }) {
  return (
    <div className="transaction-item">
      <div className={`icon-circle border-${color}`}>
        <i className={`bi ${icon}`}></i>
      </div>
      <div className="trans-info">
        <p className="trans-title">{title}</p>
        <p className="trans-time">{time}</p>
      </div>
      <span className={`trans-amount text-${color} ${isPending ? 'pending' : ''}`}>
        {amount}
      </span>
    </div>
  );
}

export default function Billing() {
  const [userInvoices, setUserInvoices] = useState([]);
  const [loading, setLoading] = useState(true);

  const [userTransactions, setUserTransactions] = useState([]);
  const [loadingTrans, setLoadingTrans] = useState(true);

  const token = localStorage.getItem("token");
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
    },
  };

  useEffect(() => {
    const fetchInvoices = async () => {
      try {
        const response = await axios.get("http://localhost:8000/api/show/invoice", config);
        setUserInvoices(response.data.data);
      } catch (error) {
        console.error("Gagal memuat invoice:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchInvoices();
  }, []);

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const response = await axios.get("http://localhost:8000/api/show/transaction", config);
        setUserTransactions(response.data.data);
      } catch (error) {
        console.error("Gagal memuat transaksi:", error);
      } finally {
        setLoadingTrans(false);
      }
    };
    fetchTransactions();
  }, []);

  return (
    <div className="billing-container">
      <header className="topbar">
        <div className="breadcrumb">Pages / Billing</div>
        <h3>Billing</h3>
      </header>

      <div className="billing-grid">
        <div className="left-column">
          <div className="upper-row">
            <div className="card credit-card-visual">
              <div className="card-top">
                <h4 className="purity-logo">Purity UI</h4>
                <i className="bi bi-wifi"></i>
              </div>
              <div className="card-number">7812 2139 0823 XXXX</div>
              <div className="card-bottom">
                <div className="card-info">
                  <span className="label">VALID THRU</span>
                  <span className="value">05/24</span>
                </div>
                <div className="card-info">
                  <span className="label">CVV</span>
                  <span className="value">09X</span>
                </div>
                <div className="mastercard-logo">
                  <div className="circle red"></div>
                  <div className="circle orange"></div>
                </div>
              </div>
            </div>

            {/* SALARY CARD */}
            <div className="card mini-info-card">
              <div className="icon-box bg-teal">
                <i className="bi bi-wallet2"></i>
              </div>
              <h4>Salary</h4>
              <p className="sub-text">Belong Interactive</p>
              <hr />
              <h3 className="amount">+$2000</h3>
            </div>

            {/* PAYPAL CARD */}
            <div className="card mini-info-card">
              <div className="icon-box bg-teal">
                <i className="bi bi-paypal"></i>
              </div>
              <h4>Paypal</h4>
              <p className="sub-text">Freelance Payment</p>
              <hr />
              <h3 className="amount">$455.00</h3>
            </div>
          </div>

          {/* PAYMENT METHOD */}
          <div className="card payment-method-card">
            <div className="card-header-flex">
              <h4 style={{ color: "black" }}>Payment Method</h4>
              <button className="btn-dark">ADD A NEW CARD</button>
            </div>
            <div className="methods-flex">
              <div className="method-item">
                <img src="https://img.icons8.com/color/48/000000/mastercard.png" alt="mc" />
                <span>7812 2139 0823 XXXX</span>
                <i className="bi bi-pencil-square ms-auto"></i>
              </div>
              <div className="method-item">
                <img src="https://img.icons8.com/color/48/000000/visa.png" alt="visa" />
                <span>7812 2139 0823 XXXX</span>
                <i className="bi bi-pencil-square ms-auto"></i>
              </div>
            </div>
          </div>
        </div>

        {/* INVOICES */}
        <div className="right-column">
          <div className="card invoice-card">
            <div className="card-header-flex">
              <h4 style={{ color: "black" }}>Invoices</h4>
              <button className="btn-outline-teal">VIEW ALL</button>
            </div>

            <div className="invoice-list">
              {loading ? (
                <p>Memuat data invoice...</p>
              ) : userInvoices.length > 0 ? (
                userInvoices.map((inv) => (
                  <div className="invoice-item" key={inv.id}>
                    <div className="inv-info">
                      <p className="inv-date">
                        {new Date(inv.invoice_date).toLocaleDateString("en-US", {
                          month: "long",
                          day: "2-digit",
                          year: "numeric",
                        })}
                      </p>
                      <p className="inv-id">{inv.invoice_code}</p>
                    </div>
                    <div className="inv-action">
                      <span className="inv-amount">${inv.amount}</span>
                      <button
                        className="pdf-btn"
                        onClick={() => inv.pdf_url && window.open(inv.pdf_url, "_blank")}
                      >
                        <i className="bi bi-file-earmark-pdf-fill"></i> PDF
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <p>Tidak ada invoice ditemukan.</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* BILLING INFORMATION */}
      <div className="billing-lower-grid">
        <div className="card billing-info-card-container">
          <h4 style={{ color: "black" }}>Billing Information</h4>
          <div className="billing-list">
            {[1, 2, 3].map((_, idx) => (
              <div className="billing-detail-item" key={idx}>
                <div className="billing-item-header">
                  <span className="client-name">Oliver Liam</span>
                  <div className="action-btns">
                    <button className="btn-delete">
                      <i className="bi bi-trash-fill"></i> DELETE
                    </button>
                    <button className="btn-edit">
                      <i className="bi bi-pencil-fill"></i> EDIT
                    </button>
                  </div>
                </div>
                <div className="client-details">
                  <p>Company Name: <span>Viking Burrito</span></p>
                  <p>Email Address: <span>oliver@burrito.com</span></p>
                  <p>VAT Number: <span>FRB1235476</span></p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* TRANSACTIONS */}
        <div className="card transactions-card">
          <div className="card-header-flex">
            <h4 style={{ color: "black" }}>Your Transactions</h4>
            <span className="date-range">
              <i className="bi bi-calendar3"></i> Recent Activity
            </span>
          </div>

          <div className="transaction-group">
            <p className="group-label">HISTORY</p>

            {loadingTrans ? (
              <p>Memuat transaksi...</p>
            ) : userTransactions.length > 0 ? (
              userTransactions.map((trans) => {
                const isPositive = parseFloat(trans.amount) >= 0;
                const isPending = trans.status === "pending";

                return (
                  <TransactionItem
                    key={trans.id}
                    icon={isPending ? "bi-exclamation-circle" : isPositive ? "bi-arrow-up" : "bi-arrow-down"}
                    color={isPending ? "gray" : isPositive ? "green" : "red"}
                    title={trans.title}
                    time={new Date(trans.transaction_date).toLocaleString("en-US", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                    amount={`${isPositive ? "+" : "-"}$${Math.abs(trans.amount).toLocaleString()}`}
                    isPending={isPending}
                  />
                );
              })
            ) : (
              <p style={{ padding: "10px", fontSize: "14px", color: "gray" }}>
                Belum ada data transaksi.
              </p>
            )}
          </div>
        </div>
      </div>

      <footer className="billing-footer">
        <p>© 2021, Made with ❤️ by Creative Tim & Simmmple for a better web</p>
      </footer>
    </div>
  );
}