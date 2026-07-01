import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Directory.css";
import {
  FiSearch,
  FiFilter,
  FiEye,
  FiEdit,
  FiTrash2,
} from "react-icons/fi";
import { residentData } from "./data/residents";

function Directory() {
  const navigate = useNavigate();
  const [residents, setResidents] = useState(residentData)
    

  const [currentPage, setCurrentPage] = useState(1);
  const residentsPerPage = 5;

  const totalPages = Math.ceil(residents.length / residentsPerPage);

  const indexOfLastResident = currentPage * residentsPerPage;
  const indexOfFirstResident = indexOfLastResident - residentsPerPage;

  const currentResidents = residents.slice(
    indexOfFirstResident,
    indexOfLastResident
  );

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages || 1);
    }
  }, [residents, currentPage, totalPages]);

  const deleteResident = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this resident?"
    );

    if (confirmDelete) {
      setResidents(residents.filter((resident) => resident.id !== id));
    }
  };

  return (
    
    <div className="directory-card">
      <div className="directory-header">
        <h2>Directory</h2>

        <div className="search-box">
          <FiSearch />
          <input type="text" placeholder="Search resident..." />
        </div>
      </div>

      <div className="filter-row">
        <button className="active">All Residents</button>
        <button>Premium Only</button>
        <button>Active Leases</button>
        <button className="filter-btn">
          <FiFilter />
          More Filters
        </button>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>User Details</th>
              <th>City</th>
              <th>Age/Gender</th>
              <th>Contact</th>
               <th>Bio</th>
              <th>Occupation</th>
              <th>Current Plan</th>
              <th>Purchased Date</th>
              <th>Last Login</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {currentResidents.map((resident) => (
              <tr key={resident.id}>
                

                <td>
                  <div className="user-info">
                    <img src={resident.imageUrl} alt={resident.name} />
                    <div>
                      <h4>{resident.name}</h4>
                      <span>{resident.email}</span>
                    </div>
                  </div>
                </td>

                <td>{resident.city}</td>
                <td>{resident.ageGender}</td>
                <td>{resident.contact}</td>
                 <td>{resident.bio}</td>

                <td>
                  {resident.occupation}
                  <br />
                  <small>{resident.religion}</small>
                </td>

                <td>
                  <span
                    className={`badge ${
                      resident.currentPlan === "Premium Pro"
                        ? "premium"
                        : resident.currentPlan === "Expired"
                        ? "expired"
                        : "basic"
                    }`}
                  >
                    {resident.currentPlan}
                  </span>
                </td>

                <td>{resident.purchaseDate}</td>
                <td>{resident.lastLogin}</td>
               
                <td>
                  <div className="action-buttons">
                    <button className="view-btn"
                    onClick={() =>
                          navigate(`/resident/${resident.id}`)
                        } >
                     <FiEye />
                    </button>

                    <button className="edit-btn">
                      <FiEdit />
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => deleteResident(resident.id)}
                    >
                      <FiTrash2 />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="directory-footer">
        <p>
          Showing {residents.length === 0 ? 0 : indexOfFirstResident + 1} to{" "}
          {Math.min(indexOfLastResident, residents.length)} of{" "}
          {residents.length} residents
        </p>

        <div className="pagination">
          <button
            className="page-arrow"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(currentPage - 1)}
          >
            ‹
          </button>

          {[...Array(totalPages)].map((_, index) => (
            <button
              key={index}
              className={`page ${
                currentPage === index + 1 ? "active-page" : ""
              }`}
              onClick={() => setCurrentPage(index + 1)}
            >
              {index + 1}
            </button>
          ))}

          <button
            className="page-arrow"
            disabled={currentPage === totalPages || totalPages === 0}
            onClick={() => setCurrentPage(currentPage + 1)}
          >
            ›
          </button>
        </div>
      </div>
    </div>
  );
}

export default Directory;