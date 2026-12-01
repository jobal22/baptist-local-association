import React, { useState } from 'react'
import './Churches.css'
import data from "../data"

function Churches() {
    const churches = data.churchList;
    const options = [...new Set(data.churchList.map(loc => loc.location))];
    const [selectedOption, setSelectedOption] = useState("All");

    const filteredItems = selectedOption === "All" ? churches : churches.filter(item => item.location === selectedOption);
  return (
    <div className='church-big-container'>
        <h1>Our Churches</h1>
        <select
                value={selectedOption}
                onChange={(e) => setSelectedOption(e.target.value)}
                className='cbc-select'
            >
                <option value="All"> All Items</option>

                {options.map((option, index) => (
                    <option key={index} value={option}>
                        {option}
                    </option>
                ))}
            </select>
        <div className='church-container'>
            {filteredItems.map((church) => (
                <div key={church.id} className='church-card'>
                    <img src = {church.img} alt="img" />
                    <h1>{church.title}</h1>
                    <div className='cc-info'>
                        <h2>Location: {church.location}</h2>
                        <a href="tel:+13187891188" className='cc-phone'>Phone: {church.phone}</a>
                        <a href={church.link} className='cc-site'>Website</a>
                    </div>
                </div>
            ))}
        </div>
    </div>
  )
}

export default Churches