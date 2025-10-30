import React, { useState } from "react";

const Member = () => {
  const [show, setShow] = useState(false);
  const [members, setMembers] = useState([
    { id: 1, name: "Alice Johnson", email: "alice@example.com", role: "Member" },
    { id: 2, name: "Bob Smith", email: "bob@example.com", role: "Member" }
  ]);
  const [formData, setFormData] = useState({ name: "", email: "", role: "" });

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAddMember = () => {
    if (formData.name && formData.email && formData.role) {
      const newMember = { id: Date.now(), ...formData };
      setMembers([...members, newMember]);
      setFormData({ name: "", email: "", role: "" });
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
        <span style={styles.breadcrumbLink}>&#8962; Home</span> / <span style={styles.breadcrumbActive}>Member</span>
      </div>

      {/* Page Title */}
      <div style={styles.title}>List of Members</div>

      {/* Add Member Button */}
      <div style={styles.addButtonContainer}>
        <button
          style={styles.addButton}
          onClick={handleShow}
          onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#276749")}
          onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#2f855a")}
        >
          Add Member
        </button>
      </div>

      {/* Member Table */}
      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>ID</th>
            <th style={styles.th}>Name</th>
            <th style={styles.th}>Email</th>
            <th style={styles.th}>Role</th>
          </tr>
        </thead>
        <tbody>
          {members.map((member) => (
            <tr key={member.id}>
              <td style={styles.td}>{member.id}</td>
              <td style={styles.td}>{member.name}</td>
              <td style={styles.td}>{member.email}</td>
              <td style={styles.td}>{member.role}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Modal */}
      {show && (
        <div style={styles.modalOverlay}>
          <div style={styles.modal}>
            <div style={styles.modalTitle}>Add New Member</div>
            <input
              style={styles.input}
              type="text"
              name="name"
              placeholder="Name"
              value={formData.name}
              onChange={handleChange}
            />
            <input
              style={styles.input}
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
            />
            <input
              style={styles.input}
              type="text"
              name="role"
              placeholder="Role"
              value={formData.role}
              onChange={handleChange}
            />
            <div style={styles.modalButtonContainer}>
              <button style={styles.buttonSecondary} onClick={handleClose}>Cancel</button>
              <button style={styles.buttonPrimary} onClick={handleAddMember}>Add</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Member;