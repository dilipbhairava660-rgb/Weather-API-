import React from 'react'
import {useSelector} from 'react-redux'
const CurrentWeatherCard = () => {

  const state = useSelector(state=>state.weatherReducer.current)
  // console.log(state)
  return (
    <div>
      <div className="card bg-base-100 w-96 shadow-sm py-5">
        <h2 className=' text-center'>City :{state?.name}</h2>
        <p className=' text-center'>Temp : {(state?.main?.temp -273).toFixed(1)} °C</p>
        <p className=' text-center'>Atmospheric : {(state?.weather[0]?. description )} </p> 
</div>
    </div>
  )
}

export default CurrentWeatherCard