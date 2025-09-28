/* eslint-disable react/prop-types */
/* eslint-disable no-unused-vars */
import React from 'react'
import './Ranks.css'

const Ranks = ({ranks}) => 
    <div className="ranks">
        {ranks.map(rank => <span key={rank}>{rank}</span>)}
    </div>

export default Ranks