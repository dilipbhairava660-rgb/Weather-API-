import React, { useEffect } from 'react'
import {useDispatch } from "react-redux";
import { fetchWeather } from './store/actions/weatherAction';
import InputSearch from './componants/inputSearch';
import CurrentWeatherCard from './componants/CurrentWeatherCard';
import ForecastWeather from './componants/ForecastWeather';
const App = () => {

//  const state = useSelector(state=>state)
 const dispatch = useDispatch();

 useEffect(()=>{
  dispatch(fetchWeather('delhi'))
 },[])
//  console.log(state)
  return (
    <div className='flex pt-20 flex-col gap-5 items-center justify-center'>
      <InputSearch/>
      <CurrentWeatherCard/>
      <ForecastWeather/>
    </div>
  )
}

export default App