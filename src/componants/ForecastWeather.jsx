import React from 'react'
import {useSelector} from 'react-redux'


const ForecastWeather = () => {
const state = useSelector(state=>state.weatherReducer.forecast)
  // console.log(state)
  return (
      <div>
      <div className="card bg-base-100 w-96 shadow-sm py-5">
       {state?.list.map((obj,ind)=>{
        return(
          <p key ={ind} className=' text-center p-1'>{obj.dt_txt} temp:{(obj.main.temp-273).toFixed(1)}</p> 
        )
       })}
        
</div>
    </div>
  )
}

export default ForecastWeather