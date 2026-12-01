import React from 'react'
import "./Staff.css"
import staff from "../img/staff.jpeg"
import data from "../data"


function Staff() {
    const staffs = data.staff;
    console.log(staffs)
  return (
    <div className='staff-container'>
        <h1>Staff & Leaders</h1>
        <img src={staff} alt="staff meeting" />
        <div className='staff-card-container'>
            {staffs.map((staff) => (
                <div key = {staff.id} className='staff-card'>
                    <img src = {staff.img} alt={staff.name} />
                    <h2>{staff.name}</h2>
                    <p>{staff.title}</p>
                </div>
            ))}
        </div>
    </div>
  )
}

export default Staff