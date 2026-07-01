import { useState } from "react";
import "./MyListing.css";
import { listingsdata } from "../Data/ListingsData";
import {
  FiEye,
  FiEdit,
  FiTrash2,
  FiMoreVertical,
  FiSearch,
  FiHome,
  FiUpload,
  FiDownload,
  FiFilter,
  FiHeart,
} from "react-icons/fi";

import Navbar from "../Components/Navbar";
import { useNavigate } from "react-router-dom";

function MyListings() {
  const [search, setSearch] = useState("");
  const [flatFilter, setFlatFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const rowsPerPage = 20;
  const navigate = useNavigate();

  const filteredListings = listingsdata.filter((item) => {
    const searchValue = search.toLowerCase();

    const matchesSearch =
      item.name?.toLowerCase().includes(searchValue) ||
      item.location?.toLowerCase().includes(searchValue) ||
      item.flatType?.toLowerCase().includes(searchValue);

    const matchesFlat = !flatFilter || item.flatType === flatFilter;

    const matchesStatus = !statusFilter || item.status === statusFilter;

    return matchesSearch && matchesFlat && matchesStatus;
  });

  const totalPages = Math.ceil(filteredListings.length / rowsPerPage);

  const lastIndex = currentPage * rowsPerPage;
  const firstIndex = lastIndex - rowsPerPage;

  const currentListings = filteredListings.slice(firstIndex, lastIndex);

  const handleSearch = (e) => {
    setSearch(e.target.value);
    setCurrentPage(1);
  };

  const handleFlatFilter = (e) => {
    setFlatFilter(e.target.value);
    setCurrentPage(1);
  };

  const handleStatusFilter = (e) => {
    setStatusFilter(e.target.value);
    setCurrentPage(1);
  };

  return (
    <>
      <Navbar />

      <div className="listing-container-list">
        <div className="listing-header-list">
          <div>
            <h1 className="page-title-list">
              <FiHome />
              My Listings
            </h1>

            <p>Manage and track all client flat requirements in one place.</p>
          </div>

          <div className="header-actions-list">
            <button className="import-btn-list">
              <FiUpload />
              Import
            </button>

            <button className="export-btn-list">
              <FiDownload />
              Export
            </button>

            <button className="add-btn-list">
              <FiHome />
              Add Listing
            </button>
          </div>
        </div>

        <div className="top-bar-list">
          <div className="search-wrapper-list">
            <FiSearch className="search-icon-list" />

            <input
              type="text"
              placeholder="Search by client name, location..."
              className="search-box-list"
              value={search}
              onChange={handleSearch}
            />

            <span className="search-shortcut-list">⌘K</span>
          </div>

          <div className="filters-list">
            <select value={flatFilter} onChange={handleFlatFilter}>
              <option value="">All Flats</option>
              <option value="1RK">1RK</option>
              <option value="1BHK">1BHK</option>
              <option value="2BHK">2BHK</option>
              <option value="3BHK">3BHK</option>
              <option value="Studio">Studio</option>
            </select>

            <select value={statusFilter} onChange={handleStatusFilter}>
              <option value="">All Status</option>
              <option value="Searching">Searching</option>
              <option value="Matched">Matched</option>
              <option value="Shortlisted">Shortlisted</option>
              <option value="Contacted">Contacted</option>
              <option value="Rented">Rented</option>
            </select>

            <button className="filter-btn-list">
              <FiFilter />
              Filter
            </button>
          </div>
        </div>

        <div className="table-info-list">
          Showing {filteredListings.length} listings
        </div>

        <div className="table-wrapper-list">
          <table className="listing-table-list">
            <thead>
              <tr>
                <th>Client</th>
                <th>Flat Type</th>
                <th>Furnishing</th>
                <th>Location</th>
                <th>Rent</th>
                <th>Deposit</th>
                <th>Occupation</th>
                <th>Lease</th>
                <th>Available For</th>
                <th>Move In</th>
                <th>Status</th>
                <th>Amenities</th>
                <th>Likes</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {currentListings.length > 0 ? (
                currentListings.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <div className="user-cell-list">
                        <div className="avatar-list">
                          {item.name
                            ?.split(" ")
                            .map((word) => word[0])
                            .join("")
                            .substring(0, 2)}
                        </div>

                        <span>{item.name}</span>
                      </div>
                    </td>

                    <td>{item.flatType}</td>
                    <td>{item.furnishing}</td>
                    <td>{item.location}</td>
                    <td className="rent-list">{item.rent}</td>
                    <td>{item.deposit}</td>
                    <td>{item.occupation}</td>
                    <td>{item.lease}</td>
                    <td>{item.availableFor}</td>
                    <td>{item.moveIn}</td>

                    <td>
                      <span
                        className={`status-badge-list ${item.status
                          ?.toLowerCase()
                          .replace(/\s+/g, "-")}`}
                      >
                        {item.status}
                      </span>
                    </td>

                    <td>
                      {item.amenities?.map((amenity, index) => (
                        <span key={index} className="amenity-tag-list">
                          {amenity}
                        </span>
                      ))}
                    </td>

                    <td>
                      <div className="listing-stats-list">
                        <span>
                          <FiHeart /> {item.likes}
                        </span>
                      </div>
                    </td>

                    <td>
                      <div className="actions-list">
                        <button
                          className="action-btn-list"
                          onClick={() => navigate(`/mylisting/${item.id}`)}
                        >
                          <FiEye />
                        </button>

                        <button className="action-btn-list">
                          <FiEdit />
                        </button>

                        <button className="action-btn-list">
                          <FiTrash2 />
                        </button>

                        <button className="action-btn-list">
                          <FiMoreVertical />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="14" style={{ textAlign: "center", padding: "30px" }}>
                    No listings found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {totalPages > 1 && (
          <div className="pagination-list">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(currentPage - 1)}
            >
              ◀
            </button>

            {[...Array(totalPages)].map((_, index) => (
              <button
                key={index}
                className={currentPage === index + 1 ? "active-page-list" : ""}
                onClick={() => setCurrentPage(index + 1)}
              >
                {index + 1}
              </button>
            ))}

            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(currentPage + 1)}
            >
              ▶
            </button>
          </div>
        )}
      </div>
    </>
  );
}

export default MyListings;