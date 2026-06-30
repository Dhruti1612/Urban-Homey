import  { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import supportData from "../data/supportData";
import "./SupportDetails.css";

import {
  FiArrowLeft,
  FiUser,
  FiPhone,
  FiMail,
  FiTag,
  FiAlertCircle,
  FiCalendar,
 
  FiSend,
  FiSave,
} from "react-icons/fi";

function SupportDetails() {
  const navigate = useNavigate();
  const { id } = useParams();

  const ticket = supportData.find(
    (item) => item.id === Number(id)
  );

   const [messages, setMessages] = useState(ticket.chat);
  const [reply, setReply] = useState("");
  const [status, setStatus] = useState(ticket.status);
  const [assignedTo, setAssignedTo] = useState(ticket.assignedTo);
  if (!ticket) {
    return (
      <>
        <div style={{ padding: "40px" }}>
          <h1>Ticket Not Found</h1>
        </div>
      </>
    );
  }

 

  const sendReply = () => {
    if (reply.trim() === "") return;

    const newMessage = {
      sender: "support",
      message: reply,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages([...messages, newMessage]);
    setReply("");
  };

  return (
    <>
   

      <div className="support-details-container">

        <button
          className="back-button"
          onClick={() => navigate(-1)}
        >
          <FiArrowLeft />
          Back
        </button>

        <div className="details-header">
          <h1>{ticket.ticketId}</h1>

          <span
            className={`status-badge ${status
              .toLowerCase()
              .replace(" ", "-")}`}
          >
            {status}
          </span>
        </div>

        <div className="details-grid">

          {/* LEFT */}

          <div className="customer-card">

            <h2>Customer Details</h2>

            <div className="customer-avatar">
              {ticket.customerName
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </div>

            <div className="info-row">
              <FiUser />
              <span>{ticket.customerName}</span>
            </div>

            <div className="info-row">
              <FiPhone />
              <span>{ticket.phoneNumber}</span>
            </div>

            <div className="info-row">
              <FiMail />
              <span>{ticket.email}</span>
            </div>

            <hr />

            <div className="info-row">
              <FiTag />
              <span>{ticket.category}</span>
            </div>

            <div className="info-row">
              <FiAlertCircle />
              <span>{ticket.priority}</span>
            </div>

            <div className="info-row">
              <FiCalendar />
              <span>{ticket.createdDate}</span>
            </div>

          </div>

          {/* CHAT */}

          <div className="chat-card">

            <div className="chat-header">
              Conversation
            </div>

            <div className="chat-body">

              {messages.map((msg, index) => (

                <div
                  key={index}
                  className={`chat-message ${msg.sender}`}
                >

                  <div className="chat-bubble">

                    <p>{msg.message}</p>

                    <span>{msg.time}</span>

                  </div>

                </div>

              ))}

            </div>

            <div className="reply-box">

              <input
                type="text"
                placeholder="Type your reply..."
                value={reply}
                onChange={(e) =>
                  setReply(e.target.value)
                }
              />

              <button onClick={sendReply}>
                <FiSend />
              </button>

            </div>

          </div>

          {/* RIGHT */}

          <div className="ticket-card">

            <h2>Ticket Details</h2>

            <label>Status</label>

            <select
              value={status}
              onChange={(e) =>
                setStatus(e.target.value)
              }
            >
              <option>Open</option>
              <option>In Progress</option>
              <option>Resolved</option>
            </select>

            <label>Assigned To</label>

            <select
              value={assignedTo}
              onChange={(e) =>
                setAssignedTo(e.target.value)
              }
            >
              <option>Priya Singh</option>
              <option>Amit Shah</option>
              <option>Neha Verma</option>
            </select>

            <label>Issue</label>

            <textarea
              value={ticket.issue}
              disabled
            />

            <button className="save-btn">
              <FiSave />
              Save Changes
            </button>

          </div>

        </div>

      </div>
    </>
  );
}

export default SupportDetails;