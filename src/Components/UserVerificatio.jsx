import { useState } from "react";
import { UsersData } from "../Data/UserVerificatindata";
import {
  FaEye,
  FaCheck,
  FaTimes,
  FaUser,
  FaEnvelope,
  FaPhone,
  FaIdCard,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import "./UserVerification.css";

function UserVerification() {
  const navigate = useNavigate();

  const [users, setUsers] = useState(UsersData);
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [confirmAction, setConfirmAction] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const usersPerPage = 5;

  const totalUsers = users.length;
  const verifiedUsers = users.filter((u) => u.status === "Verified").length;
  const pendingUsers = users.filter((u) => u.status === "Pending").length;
  const rejectedUsers = users.filter((u) => u.status === "Rejected").length;

  const filteredUsers = users.filter((user) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      user.name.toLowerCase().includes(search) ||
      user.email.toLowerCase().includes(search) ||
      user.contact.includes(search) ||
      user.documentType.toLowerCase().includes(search);

    const matchesStatus =
      statusFilter === "All" || user.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const totalPages = Math.ceil(filteredUsers.length / usersPerPage);

  const startIndex = (currentPage - 1) * usersPerPage;
  const currentUsers = filteredUsers.slice(
    startIndex,
    startIndex + usersPerPage
  );

  const handleConfirm = () => {
    setUsers((prevUsers) =>
      prevUsers.map((user) =>
        user.id === confirmAction.user.id
          ? {
              ...user,
              status:
                confirmAction.type === "approve" ? "Verified" : "Rejected",
              approvedBy: confirmAction.type === "approve" ? "Admin" : "--",
            }
          : user
      )
    );

    setConfirmAction(null);
  };

  return (
    <div className="user-verification-page">
      <div className="uv-header">
        <div>
          <h1>User Verification</h1>
          <p>Manage identity verification requests</p>
        </div>

        <button className="add-btn" onClick={() => navigate("/verification")}>
          + Add Verification
        </button>
      </div>

      <div className="uv-stats-row">
        <div className="uv-stat-card">
          <h3>{totalUsers}</h3>
          <p>Total Users</p>
        </div>

        <div className="uv-stat-card verified-card">
          <h3>{verifiedUsers}</h3>
          <p>Verified</p>
        </div>

        <div className="uv-stat-card pending-card">
          <h3>{pendingUsers}</h3>
          <p>Pending</p>
        </div>

        <div className="uv-stat-card rejected-card">
          <h3>{rejectedUsers}</h3>
          <p>Rejected</p>
        </div>
      </div>

      <div className="uv-table-card">
        <div className="uv-table-top">
          <h2>Verification Requests</h2>

          <div className="uv-filter-box">
            <input
              type="text"
              placeholder="Search user..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
            />

            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="All">All</option>
              <option value="Verified">Verified</option>
              <option value="Pending">Pending</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
        </div>

        <div className="uv-table-responsive">
          <table>
            <thead>
              <tr>
                <th>User Name</th>
                <th>Email</th>
                <th>Contact No</th>
                <th>Document Type</th>
                <th>Selfie</th>
                <th>Document</th>
                <th>Face Match</th>
                <th>Status</th>
                <th>Approved By</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {currentUsers.length > 0 ? (
                currentUsers.map((user) => (
                  <tr key={user.id}>
                    <td>
                      <div className="uv-user-info">
                        <div className="uv-avatar">{user.name.charAt(0)}</div>
                        <span>{user.name}</span>
                      </div>
                    </td>

                    <td>{user.email}</td>
                    <td>{user.contact}</td>
                    <td>{user.documentType}</td>

                    <td>
                      <img
                        src={user.selfie}
                        alt={user.name}
                        className="uv-selfie-image"
                        onClick={() => setSelectedImage(user.selfie)}
                      />
                    </td>

                    <td>
                      <img
                        src={user.documentImage}
                        alt={user.documentType}
                        className="uv-document-image"
                        onClick={() => setSelectedImage(user.documentImage)}
                      />
                    </td>

                    <td>
                      <span
                        className={`uv-match ${
                          user.faceMatch === "Mismatch"
                            ? "mismatch"
                            : user.faceMatch === "Pending Review"
                            ? "review"
                            : "matched"
                        }`}
                      >
                        {user.faceMatch}
                      </span>
                    </td>

                    <td>
                      <span
                        className={`uv-status ${user.status.toLowerCase()}`}
                      >
                        {user.status}
                      </span>
                    </td>

                    <td>
                      <span className="uv-approved-by">
                        {user.status === "Verified"
                          ? `Approved by ${user.approvedBy}`
                          : "--"}
                      </span>
                    </td>

                    <td>
                      <div className="uv-action-buttons">
                        <button
                          className="uv-view-btn"
                          onClick={() => setSelectedUser(user)}
                          title="View"
                        >
                          <FaEye />
                        </button>

                        <button
                          className="uv-approve-btn"
                          title="Approve"
                          onClick={() =>
                            setConfirmAction({
                              type: "approve",
                              user,
                            })
                          }
                        >
                          <FaCheck />
                        </button>

                        <button
                          className="uv-reject-btn"
                          title="Reject"
                          onClick={() =>
                            setConfirmAction({
                              type: "reject",
                              user,
                            })
                          }
                        >
                          <FaTimes />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="10" className="uv-no-data">
                    No users found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {totalPages > 1 && (
          <div className="uv-pagination">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(currentPage - 1)}
            >
              Prev
            </button>

            {[...Array(totalPages)].map((_, index) => (
              <button
                key={index}
                className={currentPage === index + 1 ? "active-page" : ""}
                onClick={() => setCurrentPage(index + 1)}
              >
                {index + 1}
              </button>
            ))}

            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(currentPage + 1)}
            >
              Next
            </button>
          </div>
        )}
      </div>

      {selectedImage && (
        <div className="uv-image-modal" onClick={() => setSelectedImage(null)}>
          <div
            className="uv-image-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="uv-close-modal"
              onClick={() => setSelectedImage(null)}
            >
              ✕
            </button>

            <img src={selectedImage} alt="Preview" />
          </div>
        </div>
      )}

      {selectedUser && (
        <div className="uv-user-modal" onClick={() => setSelectedUser(null)}>
          <div
            className="uv-user-modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="uv-close-user"
              onClick={() => setSelectedUser(null)}
            >
              ✕
            </button>

            <h2>User Verification Details</h2>

            <div className="uv-profile-row">
              <img src={selectedUser.selfie} alt={selectedUser.name} />

              <div>
                <h3>{selectedUser.name}</h3>
                <span
                  className={`uv-status ${selectedUser.status.toLowerCase()}`}
                >
                  {selectedUser.status}
                </span>
              </div>
            </div>

            <div className="uv-detail-list">
              <p>
                <FaUser /> <b>Name:</b> {selectedUser.name}
              </p>
              <p>
                <FaEnvelope /> <b>Email:</b> {selectedUser.email}
              </p>
              <p>
                <FaPhone /> <b>Contact:</b> {selectedUser.contact}
              </p>
              <p>
                <FaIdCard /> <b>Document Type:</b>{" "}
                {selectedUser.documentType}
              </p>
              <p>
                <FaCheck /> <b>Face Match:</b> {selectedUser.faceMatch}
              </p>
              <p>
                <FaUser /> <b>Approved By:</b>{" "}
                {selectedUser.status === "Verified"
                  ? `Approved by ${selectedUser.approvedBy}`
                  : "--"}
              </p>
            </div>

            <div className="uv-doc-preview">
              <div>
                <h4>Selfie Image</h4>
                <img src={selectedUser.selfie} alt="Selfie" />
              </div>

              <div>
                <h4>Document Image</h4>
                <img src={selectedUser.documentImage} alt="Document" />
              </div>
            </div>
          </div>
        </div>
      )}

      {confirmAction && (
        <div className="uv-confirm-modal">
          <div className="uv-confirm-card">
            <button
              className="uv-confirm-close"
              onClick={() => setConfirmAction(null)}
            >
              ✕
            </button>

            <div
              className={`uv-confirm-icon ${
                confirmAction.type === "approve" ? "approve" : "reject"
              }`}
            >
              {confirmAction.type === "approve" ? <FaCheck /> : <FaTimes />}
            </div>

            <h2>
              Are you sure you want to{" "}
              {confirmAction.type === "approve" ? "approve" : "reject"}?
            </h2>

            <p>
              User: <b>{confirmAction.user.name}</b>
            </p>

            <div className="uv-confirm-actions">
              <button
                className="uv-cancel-btn"
                onClick={() => setConfirmAction(null)}
              >
                Cancel
              </button>

              <button
                className={
                  confirmAction.type === "approve"
                    ? "uv-final-approve"
                    : "uv-final-reject"
                }
                onClick={handleConfirm}
              >
                Yes,{" "}
                {confirmAction.type === "approve" ? "Approve" : "Reject"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default UserVerification;