import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import JobCard from './components/JobCard'
import Navbar from './components/Navbar'
import SearchBar from './components/SearchBar'
import jobData from "./JobDummyData"

function App() {

  const [filters, setFilters] = useState({
role: "",
type: "",
location: "",
experience: ""
});


const [customSearch, setCustomSearch] = useState(false);


const handleFilterChange = (name, value) => {
setFilters(prev => ({ ...prev, [name]: value }));
};


const handleSearch = () => {
setCustomSearch(true);
};
const clearFilters = () => {
setFilters({ role: "", type: "", location: "", experience: "" });
setCustomSearch(false);
};


const filteredJobs = jobData.filter(job => {
  return (
    (filters.role === "" || job.title === filters.role) &&
    (filters.type === "" || job.type === filters.type) &&
    (filters.location === "" || job.location === filters.location) &&
    (filters.experience === "" || job.experience === filters.experience)
  );
});
  

  return (
    <div>
        <Navbar/>
        <Header/>
        <SearchBar
        filters={filters}
onChange={handleFilterChange}
onSearch={handleSearch}
        />
        {customSearch && (
<div className='flex justify-center'>
<button onClick={clearFilters}>
<p className='bg-red-500 px-10 py-2 rounded-md text-white'>Clear Filters</p>
</button>
</div>
)}
        {(customSearch ? filteredJobs : jobData).map((job) => (
  <JobCard key={job.id} {...job} />
))}
        
    </div>
  )
}

export default App
