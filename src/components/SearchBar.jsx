import React from "react";

function SearchBar({ filters, onChange, onSearch }) {
  return (
    <div className="grid grid-cols-2 ml-[-10px] md:ml-0 md:flex  gap-4 my-5 justify-center px-10">
      <select
        className="w-38 md:w-64 py-3 pl-2 bg-zinc-200 font-semibold rounded-md"
        value={filters.role}
        onChange={(e) => onChange("role", e.target.value)}
      >
        <option value="">Job Role</option>
        <option value="iOS Developer">iOS Developer</option>
        <option value="Frontend Developer">Frontend Developer</option>
        <option value="Backend Developer">Backend Developer</option>
        <option value="Android Developer">Android Developer</option>
        <option value="Developer Advocate">Developer Advocate</option>
      </select>

      <select
        className="w-38 md:w-64 py-3 pl-2 bg-zinc-200 font-semibold rounded-md"
        value={filters.type}
        onChange={(e) => onChange("type", e.target.value)}
      >
        <option value="">Job Type</option>
        <option value="Full Time">Full Time</option>
        <option value="Part Time">Part Time</option>
        <option value="Contract">Contract</option>
      </select>
      <select
        className="w-38 md:w-64 py-3 pl-2 bg-zinc-200 font-semibold rounded-md"
        value={filters.location}
        onChange={(e) => onChange("location", e.target.value)}
      >
        <option value="">Location</option>
        <option value="Remote">Remote</option>
        <option value="In-Office">In-Office</option>
        <option value="Hybrid">Hybrid</option>
      </select>

      <select
        className="w-38 md:w-64 py-3 pl-2 bg-zinc-200 font-semibold rounded-md"
        value={filters.experience}
        onChange={(e) => onChange("experience", e.target.value)}
      >
        <option value="">Experience</option>
        <option value="Fresher">Fresher</option>
        <option value="Junior Level">Junior Level</option>
        <option value="Mid Level">Mid Level</option>
        <option value="Senior Level">Senior Level</option>
      </select>
      <button
        onClick={onSearch}
        className="w-full  ml-22 md:ml-0 md:w-45  bg-blue-500 text-white font-bold py-3 rounded-md cursor-pointer"
      >
        Search
      </button>
    </div>
  );
}

export default SearchBar;
