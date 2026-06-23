const SearchFilter = ({
  search,
  setSearch,
  statusFilter,
  setStatusFilter,
}) => {
  return (
    <>
    <div className="search-filter">
      <input
        type="text"
        placeholder="Search Course"
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
      />

      <select
        value={statusFilter}
        onChange={(e) =>
          setStatusFilter(e.target.value)
        }
      >
        <option value="">
          All
        </option>

        <option value="Completed">
          Completed
        </option>

        <option value="Pending">
          Pending
        </option>
      </select>
      </div>
    </>
  );
};

export default SearchFilter;