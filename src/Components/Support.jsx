import { useState } from "react";
import "./Support.css";
import supportData from "../Data/supportData";
import { useNavigate } from "react-router-dom";

import {
  FiSearch,
  FiRefreshCw,
  FiEye,
  FiAlertCircle,
  FiClock,
  FiCheckCircle,
  FiUsers,
  FiUpload,
  FiDownload,
} from "react-icons/fi";

function Support() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [assigned, setAssigned] = useState("");
  const [priority, setPriority] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const rowsPerPage = 20;

  const filteredData = supportData.filter((ticket) => {
    const matchesSearch =
      ticket.customerName.toLowerCase().includes(search.toLowerCase()) ||
      ticket.phoneNumber.includes(search) ||
      ticket.ticketId.toLowerCase().includes(search.toLowerCase());

    const matchesStatus = !status || ticket.status === status;

    const matchesAssigned = !assigned || ticket.assignedTo === assigned;

    const matchesPriority = !priority || ticket.priority === priority;

    return matchesSearch && matchesStatus && matchesAssigned && matchesPriority;
  });

  const totalTickets = supportData.length;

  const openTickets = supportData.filter(
    (ticket) => ticket.status === "Open",
  ).length;

  const progressTickets = supportData.filter(
    (ticket) => ticket.status === "In Progress",
  ).length;

  const resolvedTickets = supportData.filter(
    (ticket) => ticket.status === "Resolved",
  ).length;

  const lastIndex = currentPage * rowsPerPage;
  const firstIndex = lastIndex - rowsPerPage;

  const currentTickets = filteredData.slice(firstIndex, lastIndex);

  const totalPages = Math.ceil(filteredData.length / rowsPerPage);

  return (
    <>
      

      <div className="support-container">
        <div className="support-header">
          <h1>Support Tickets</h1>

          <div className="header-actions">
            <button className="import-btn">
              <FiUpload />
              Import
            </button>

            <button className="export-btn">
              <FiDownload />
              Export
            </button>

            <button className="new-ticket-btn">+ New Ticket</button>
          </div>
        </div>

        {/* Summary Cards */}

        <div className="summary-grid">
          <div className="summary-card">
            <FiUsers />
            <h2>{totalTickets}</h2>
            <p>Total Tickets</p>
          </div>

          <div className="summary-card">
            <FiAlertCircle />
            <h2>{openTickets}</h2>
            <p>Open</p>
          </div>

          <div className="summary-card">
            <FiClock />
            <h2>{progressTickets}</h2>
            <p>In Progress</p>
          </div>

          <div className="summary-card">
            <FiCheckCircle />
            <h2>{resolvedTickets}</h2>
            <p>Resolved</p>
          </div>
        </div>

        {/* Search & Filters */}

        <div className="filter-bar">
          <div className="search-box">
            <FiSearch />

            <input
              type="text"
              placeholder="Search Ticket ID, Customer or Phone..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="">All Status</option>
            <option value="Open">Open</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
          </select>

          <select
            value={assigned}
            onChange={(e) => setAssigned(e.target.value)}
          >
            <option value="">Assigned To</option>

            {[...new Set(supportData.map((ticket) => ticket.assignedTo))].map(
              (person) => (
                <option key={person} value={person}>
                  {person}
                </option>
              ),
            )}
          </select>

          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option value="">Priority</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
            <option value="Critical">Critical</option>
          </select>

          <button
            className="refresh-btn"
            onClick={() => {
              setSearch("");
              setStatus("");
              setAssigned("");
              setPriority("");
            }}
          >
            <FiRefreshCw />
          </button>
        </div>

        <div className="table-info">
          <p>
            Showing <strong>{filteredData.length}</strong> of{" "}
            <strong>{supportData.length}</strong>
          </p>
        </div>

        <div className="table-wrapper">
          <table className="support-table">
            <thead>
              <tr>
                <th>Ticket ID</th>
                <th>Customer</th>
                <th>Phone</th>
                <th>Issue</th>
                <th>Category</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Assigned To</th>
                <th>Created</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {currentTickets.map((ticket) => (
                <tr key={ticket.id}>
                  <td>{ticket.ticketId}</td>

                  <td>{ticket.customerName}</td>

                  <td>{ticket.phoneNumber}</td>

                  <td>{ticket.issue}</td>

                  <td>{ticket.category}</td>

                  <td>
                    <span
                      className={`priority ${ticket.priority.toLowerCase()}`}
                    >
                      {ticket.priority}
                    </span>
                  </td>

                  <td>
                    <span
                      className={`status ${ticket.status
                        .toLowerCase()
                        .replace(" ", "-")}`}
                    >
                      {ticket.status}
                    </span>
                  </td>

                  <td>{ticket.assignedTo}</td>

                  <td>{ticket.createdDate}</td>

                  <td>
                    <button
                      className="view-btn"
                      onClick={() => navigate(`/support/${ticket.id}`)}
                    >
                      <FiEye />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}

        <div className="pagination">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((prev) => prev - 1)}
          >
            ◀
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
            disabled={currentPage === totalPages || totalPages === 0}
            onClick={() => setCurrentPage((prev) => prev + 1)}
          >
            ▶
          </button>
        </div>
      </div>
    </>
  );
}

export default Support;