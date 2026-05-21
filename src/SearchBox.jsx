function SearchBox({ city, onCityChange, onSearch }) {

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') 
      onSearch()
  }

  return (
    <div className="search-box">
      <input
        type="text"
        placeholder="Enter city name..."
        value={city}
        onChange={(e) => onCityChange(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      <button onClick={onSearch}>Search</button>
    </div>
  )
}

export default SearchBox