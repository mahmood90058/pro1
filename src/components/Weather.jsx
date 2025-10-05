// import React, { useState } from 'react'
// import "./Weather.css"
// import { FaSearch, FaWind } from "react-icons/fa";
// import { FaLocationDot } from "react-icons/fa6";
// import { WiHumidity } from "react-icons/wi";


// const Weather = () => {
//     const [city, setCity]= useState('')
//     const [weather, setWeather]= useState()
//     const [error, setError]= useState('')
//     const API_KEY= "f5be73fd61baa6038f1ccac428a05eac";
//     const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;

//     function handleOnChange(e){
//         setCity(e.target.value)
//     }


//     async function fetchData(){
//         try{
//             let response= await fetch(url)
//             let outPut= await response.json()
//             if(response.ok){
//                 setWeather(outPut)
//                 console.log(outPut)
//                 setError("")
                
//             }else{
//                 setError("No Data Found. Please Enter a valid City")
//             }

//         }

//         catch(error){

//         }
//     }


//   return (
//     <div className='container'>
//         <div className='city'>
//         <input type="text" value={city} onChange={handleOnChange} placeholder='Enter your city...' />
//         <button onClick={()=>fetchData()}>
//         <FaSearch />


//         </button>

//         </div>

//         {
//             error && <p className='error-massage'>{error}</p>
//         }

//         {
//             weather && weather.weather &&
//             <div className='content'>
//             <div className='weather-img'>
//             <img src={` https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`} alt="" />
//             <div className='weather-des'>

//             <h3>{weather.weather[0].description}</h3>
//             </div>

//             </div>
//             <div className='weather-temp'>
//             <h2>{weather.main.temp} <span>&deg;C</span></h2>

//             </div>

//             <div className='city-weather'>
//                 <div className='location'>
//                 <FaLocationDot />
//                 </div>
//                 <p>{weather.name}, <span>{weather.sys.country}</span></p>

//             </div>

//             <div className='weather-stats'>
//             <div className='wind'>
//             <div className='wind-icon'>
//             <FaWind/>

//             </div>
//             <h3 className='wind-speed'>{weather.wind.speed} <span>km/h</span></h3>
//             <h3 className='wind-heading'>Wind Speed</h3>

//             </div>

//             <div className='humadity'>
//             <div className='humadity-icon'>
//             <WiHumidity />
//             </div>
//             <h3 className='humidity-percent'>{weather.main.humidity} <span>%</span></h3>
//             <h3 className='humidity-heading'>Humidity </h3>
            



//             </div>

//             </div>




//             </div>
//         }
//     </div>
//   )
// }

// export default Weather

