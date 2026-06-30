import { useState } from "react";
import "./Flatmates.css";
import { useNavigate } from "react-router-dom";
import { candidatesData } from "../Data/Flatmates";
import { FiEye,FiEdit, FiTrash2,} from "react-icons/fi";


function Flatmates() {
  const navigate = useNavigate();
  const [page, setPage] = useState(1);

  const [flatType, setFlatType] = useState("All Types");
  const [occupancy, setOccupancy] = useState("Any");
  const [budget, setBudget] = useState("Any Budget");

  const perPage = 5;

  const getBudgetNumber = (budgetText) => {
    const numbers = budgetText.match(/\d+/g);

    if (!numbers) return 0;

    return Number(numbers.join(""));
  };

  const filteredCandidates = candidatesData.filter((candidate) => {
    const flatMatch =
      flatType === "All Types" || candidate.flat.includes(flatType);

    const occupancyMatch =
      occupancy === "Any" || candidate.occupancy. includes(occupancy);

    const candidateBudget = getBudgetNumber(candidate.budget);

    let budgetMatch = true;

    if (budget === "₹5,000 - ₹10,000") {
      budgetMatch =
        candidateBudget >= 5000 &&
        candidateBudget <= 10000;
    } else if (
      budget === "₹10,000 - ₹20,000"
    ) {
      budgetMatch =
        candidateBudget >= 10000 &&
        candidateBudget <= 20000;
    } else if (budget === "₹20,000+") {
      budgetMatch =
        candidateBudget >= 20000;
    }

    return flatMatch && occupancyMatch && budgetMatch;
  });

  const totalPages = Math.ceil(filteredCandidates.length / perPage);

  const startIndex = (page - 1) * perPage;

  const currentCandidates = filteredCandidates.slice(
    startIndex,
    startIndex + perPage
  );

  const handleFlatTypeChange = (e) => {
    setFlatType(e.target.value);
    setPage(1);
  };

  const handleOccupancyChange = (e) => {
    setOccupancy(e.target.value);
    setPage(1);
  };

  const handleBudgetChange = (e) => {
    setBudget(e.target.value);
    setPage(1);
  };

  return (
    <>
      <div className="candidate-card-flatmates">
         <div className="directory-header-flatmates">
        <h2>Flatmates</h2>
        <div className="filter-bar-flatmates">
          <div className="filter-item-flatmates">
            <label>FLAT TYPE</label>
            <select value={flatType} onChange={handleFlatTypeChange}>
              <option>All Types</option>
              <option>Studio</option>
              <option>1BHK</option>
              <option>2BHK</option>
              <option>3BHK</option>
            </select>
          </div>

          <div className="filter-item-flatmates">
            <label>OCCUPANCY</label>
            <select value={occupancy} onChange={handleOccupancyChange}>
              <option>Any</option>
              <option>Single</option>
              <option>Shared</option>
              <option>Double</option>
            </select>
          </div>

          <div className="filter-item-flatmates">
            <label>BUDGET RANGE</label>
            <select value={budget} onChange={handleBudgetChange}>
              <option>Any Budget</option>
              <option>₹5,000 - ₹10,000</option>
              <option>₹10,000 - ₹20,000</option>
              <option>₹20,000+</option>
            </select>
          </div>

          <div className="filter-item-flatmates">
            <label>STATUS</label>
            <button className="active-status-flatmates">Active</button>
          </div>

          <span className="matched-text-flatmates">
            {filteredCandidates.length} Matched
          </span>
        </div>

        <div className="table-wrapper-flatmates">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>City & Age</th>
                <th>Occupation / Religion</th>
                <th>Gender</th>
                <th>Moving Date</th>
                <th>Budget</th>
                <th>Flat / Occupancy</th>
                <th>Amenities</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {currentCandidates.length > 0 ? (
                currentCandidates.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <div className="user-box-flatmates">
                        <img src={item.image} alt={item.name} />

                        <div>
                          <h4>{item.name}</h4>
                          <p>Ref ID: {item.refId}</p>
                        </div>
                      </div>
                    </td>

                    <td>
                      {item.city}
                      <br />
                      <small>{item.age} years</small>
                    </td>

                    <td>
                      {item.occupation}
                      <br />
                      <small>{item.religion}</small>
                    </td>

                    <td>{item.gender}</td>

                    <td>
                      {item.movingDate}
                      <br />
                      <small>{item.note}</small>
                    </td>

                    <td>
                      <strong>{item.budget}</strong>
                      <br />
                      <small>Monthly</small>
                    </td>

                    <td>
                      {item.flat}
                      <br />
                      <small>{item.occupancy}</small>
                    </td>

                    <td>
                      <div className="tags-flatmates">
                        {item.amenities.map((tag, index) => (
                          <span key={index}>{tag}</span>
                        ))}
                      </div>
                    </td>
                    <td>
                <div className="action-buttons">
                  <button
                    className="view-btn"
                     onClick={() => navigate(`/flatmates/${item.id}`)}
                  >
                    <FiEye />
                  </button>

                  <button className="edit-btn">
                    <FiEdit />
                  </button>

                  <button
                    className="delete-btn"
                  >
                    <FiTrash2 />
                  </button>
                </div>
              </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="no-data-flatmates">
                    No candidates found
                  </td>
                  
              </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="footer-flatmates">
          <p>
            Showing {currentCandidates.length} of {filteredCandidates.length}{" "}
            candidates
          </p>

          <div className="pagination-flatmates">
            <button
              className="page-arrow-flatmates"
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
            >
              ←
            </button>

            {[...Array(totalPages)].map((_, index) => (
              <button
                key={index}
                className={`page-flatmates ${
                  page === index + 1 ? "active-page-flatmates" : ""
                }`}
                onClick={() => setPage(index + 1)}
              >
                {index + 1}
              </button>
            ))}

            <button
              className="page-arrow-flatmates"
              disabled={page === totalPages || totalPages === 0}
              onClick={() => setPage(page + 1)}
            >
              →
            </button>
          </div>
        </div>
      </div>
      </div>
    </>
  );
}

export default Flatmates;