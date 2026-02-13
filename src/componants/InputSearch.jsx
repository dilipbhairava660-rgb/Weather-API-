import React, { useState } from 'react'
import { useDispatch } from "react-redux";
import {fetchWeather} from '../store/actions/weatherAction'
const InputSearch = () => {
  const [value,setValue]=useState('')
  const dispatch = useDispatch();
 const inputHandlar = (e)=>{
          const val =e.target.value
          setValue(val)
        }
 const clickHandlar =()=>{
  dispatch(fetchWeather(value))
 }
  return (
    <div className="join">
      <label className="input">
        <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
          <g
            strokeLinejoin="round"
            strokeLinecap="round"
            strokeWidth="2.5"
            fill="none"
            stroke="currentColor"
          >
            <circle cx="11" cy="11" r="8"></circle>
            <path d="m21 21-4.3-4.3"></path>
          </g>
        </svg>
        <input type="search" required placeholder="Enter City Name" onChange={inputHandlar}/>
      </label>
      <button className="btn btn-accent join-item" onClick={clickHandlar}>Search</button>
    </div>
  )
}

export default InputSearch