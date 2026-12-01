import React from 'react'
import {Routes, Route} from "react-router-dom"
import Home from './Components/HomePage';
import Staff from "./Components/Staff";
import NoMatch from './NoMatch';
import Churches from './Components/Churches'


function RootRoutes() {
  return (
    <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/staff" element={<Staff/>} />
        <Route path="/churches" element={<Churches/>} />
        {/* <Route path="/discipleship/gospel" element={<Gospel/>} />
        <Route path="/discipleship/testimony" element={<Testimony/>} />
        <Route path="/discipleship/assurance" element={<Assurance/>} />
        <Route path="/discipleship/baptism" element={<Baptism/>} />
        <Route path="/discipleship/evangelism" element={<Evangelism/>} />
        <Route path="/discipleship/bible" element={<Bible/>} />
        <Route path="/discipleship/prayer" element={<Prayer/>} />
        <Route path="/discipleship/church" element={<Church/>} /> */}
        <Route path="*" element={<NoMatch />} />
    </Routes>
  )
}

export default RootRoutes