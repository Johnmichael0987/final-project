import React, { useState } from "react";

const Payment = () => {
  const [show, setShow] = useState(false);
  const [payments, setPayments] = useState([
    { id: 1, member: "Alice Johnson", amount: 100, date: "2025-10-30" },
    { id: 2, member: "Bob Smith", amount: 50, date: "2025-10-29" },
  ]);
  const [formData, setFormData] = useState({ member: "", amount: "", date: "" });

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAddPayment = () => {
    if (formData.member && formData.amount && formData.date) {
      const newPayment = { id: Date.now(), ...formData };
      setPayments([...payments, newPayment]);
      setFormData({ member: "", amount: "", date: "" });
      handleClose();
    } else {
      alert("Please fill all fields");
    }
  };

  // Inline styles
  const styles = {
    container: { padding: "24px", fontFamily: "Arial, sans-serif", backgroundColor: "#f7fafc", minHeight: "100vh" },
    breadcrumb: { marginBottom: "16px", color: "#4a5568" },
    breadcrumbLink: { color: "#2f855a", textDecoration: "none", marginRight: "8px" },
    breadcrumbActive: { fontWeight: "bold" },
    title: { fontSize: "28px", fontWeight: "700", marginBottom: "24px", color: "#1a202c" },
    addButtonContainer: { display: "flex", justifyContent: "flex-end", marginBottom: "24px" },
    addButton: { backgroundColor: "#2f855a", color: "#fff", fontWeight: "600", padding: "12px 24px", border: "none", borderRadius: "8px", cursor: "pointer", transition: "all 0.3s" },
    table: { width: "100%", borderCollapse: "collapse", marginBottom: "40px" },
    th: { borderBottom: "2px solid #cbd5e0", textAlign: "left", padding: "12px", backgroundColor: "#edf2f7", color: "#2d3748" },
    td: { borderBottom: "1px solid #e2e8f0", padding: "12px", color: "#4a5568" },
    modalOverlay: { position: "fixed", top: 0, left: 0, width: "100%", height: "100%", backgroundColor: "rgba(0,0,0,0.5)", display: "flex", justifyContent: "center", alignItems: "center" },
    modal: { backgroundColor: "#fff", padding: "32px", borderRadius: "16px", width: "400px", boxShadow: "0 8px 16px rgba(0,0,0,0.2)" },
    modalTitle: { fontSize: "24px", fontWeight: "700", marginBottom: "24px", color: "#1a202c" },
    input: { width: "100%", padding: "10px 12px", marginBottom: "16px", borderRadius: "8px", border: "1px solid #cbd5e0", fontSize: "16px" },
    modalButtonContainer: { display: "flex", justifyContent: "flex-end", gap: "12px", marginTop: "16px" },
    buttonPrimary: { backgroundColor: "#2f855a", color: "#fff", border: "none", padding: "10px 20px", borderRadius: "8px", cursor: "pointer" },
    buttonSecondary: { backgroundColor: "#e2e8f0", color: "#1a202c", border: "none", padding: "10px 20px", borderRadius: "8px", cursor: "pointer" }
  };

  return (
    <div style={styles.container}>
      {/* Breadcrumb */}
      <div style={styles.breadcrumb}>
        <span style={styles.breadcrumbLink}>&#8962; Home</span> / <span style={styles.breadcrumbActive}>Payment</span>
      </div>

      {/* Page Title */}
      <div style={styles.title}>List of Payments</div>

      {/* Add Payment Button */}
      <div style={styles.addButtonContainer}>
        <button
          style={styles.addButton}
          onClick={handleShow}
          onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#276749")}
          onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#2f855a")}
        >
          Add Payment
        </button>
      </div>

      {/* Payment Table */}
      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>ID</th>
            <th style={styles.th}>Member</th>
            <th style={styles.th}>Amount</th>
            <th style={styles.th}>Date</th>
          </tr>
        </thead>
        <tbody>
          {payments.map((payment) => (
            <tr key={payment.id}>
              <td style={styles.td}>{payment.id}</td>
              <td style={styles.td}>{payment.member}</td>
              <td style={styles.td}>${payment.amount}</td>
              <td style={styles.td}>{payment.date}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Modal */}
      {show && (
        <div style={styles.modalOverlay}>
          <div style={styles.modal}>
            <div style={styles.modalTitle}>Add New Payment</div>
            <input
              style={styles.input}
              type="text"
              name="member"
              placeholder="Member Name"
              value={formData.member}
              onChange={handleChange}
            />
            <input
              style={styles.input}
              type="number"
              name="amount"
              placeholder="Amount"
              value={formData.amount}
              onChange={handleChange}
            />
            <input
              style={styles.input}
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
            />
            <div style={styles.modalButtonContainer}>
              <button style={styles.buttonSecondary} onClick={handleClose}>Cancel</button>
              <button style={styles.buttonPrimary} onClick={handleAddPayment}>Add</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Payment;
