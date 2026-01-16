import React, { useEffect, useState } from 'react'
import air_pressure_icon from '../../Assets/images/air-pressure.png'
import humidity_icon from '../../Assets/images/humidity.png'
import uv_icon from '../../Assets/images/uv-index.png'
import wind_icon from '../../Assets/images/wind.png'
import error_icon from '../../Assets/images/error.png'

const Card = ({ weatherData }) => {

    let date = new Date().toLocaleDateString('en-us', { weekday: "long", year: "numeric", month: "short", day: "numeric" })

    const [dateTime, setDateTime] = useState(new Date());

    useEffect(() => {
        const intervalId = setInterval(() => {
            setDateTime(new Date());
        }, 1000)

        return () => clearInterval(intervalId);
    }, [])

    return (
        <>
            <div className='d-flex justify-content-center mt-5'>
                <div className="d-flex justify-content-center w-100 row row-cols-1 row-cols-md-2 g-4">
                    <div className="col">
                        <div className="card  border border-primary-subtle rounded">
                            <div className='d-flex ' style={{ height: '180px' }}>
                                <div className='d-flex justify-content-evenly align-items-center w-50 bg-primary gap-3 text-white'>
                                    {
                                        weatherData && !weatherData.firstTime && weatherData.success ? <div className="text-center" style={{ maxWidth: '180px' }}>
                                            <img src={weatherData.weather_icon} className="text-center border border-dark rounded-4" alt="..." />
                                            <h5 className='mt-2'>{weatherData.weather}</h5>
                                        </div> : (weatherData.firstTime ? <div className="text-center"><img width="100" height="100" src="https://img.icons8.com/external-flaticons-flat-flat-icons/64/external-weather-news-digital-nomading-relocation-flaticons-flat-flat-icons-2.png" alt="external-weather-news-digital-nomading-relocation-flaticons-flat-flat-icons-2" />
                                            <h5>Weather Report</h5></div> : <div className="text-center"><img width="70" height="70" src={error_icon} alt="" /> <h5 className='text-danger mt-2'>OOPS!</h5> </div>)
                                    }
                                    {
                                        weatherData && !weatherData.firstTime && weatherData.success ? <div className='d-flex flex-column '>
                                            <p style={{ margin: '0' }}>City : {weatherData.city}</p>
                                            <p style={{ margin: '0' }}>Region : {weatherData.region}</p>
                                            <p style={{ margin: '0' }}>Country : {weatherData.country}</p>
                                        </div> : (weatherData.firstTime ? '' : '')
                                    }
                                </div>
                                <div className='d-flex justify-content-center flex-column align-items-center w-50 bg-body-secondary'>
                                    {
                                        weatherData && !weatherData.firstTime && weatherData.success ?
                                            <h2>{weatherData.temperature} <span className='fs-4'>&deg;C</span></h2> : ''
                                    }
                                    <h4>{date}</h4>
                                    <h5>{dateTime.toLocaleTimeString()}</h5>
                                    {weatherData && !weatherData.firstTime && weatherData.success ? <p>Timezone : {weatherData.timezone}</p> : ''}
                                    <p></p>
                                </div>
                            </div>
                            <div className="d-flex justify-content-center p-5 w-100  align-items-center text-center card-body bg-dark text-white">

                                {
                                    weatherData && !weatherData.firstTime && weatherData.success ? <>
                                        <div className=''>
                                            <p>{weatherData.air_pressure} mb <img width="25" height="25" src={air_pressure_icon} alt="light-rain-2--v1" /></p>
                                            <p>Air Pressure</p>
                                        </div >
                                        <div className='ms-5'>
                                            <p>{weatherData.humidity} % <img width="25" height="25" src={humidity_icon} alt="light-rain-2--v1" /></p>
                                            <p>Humidity</p>
                                        </div>
                                        <div className='ms-5 text-center'>
                                            <p>{weatherData.uv_index} <img width="25" height="25" src={uv_icon} alt="light-rain-2--v1" /></p>
                                            <p>UV Index</p>
                                        </div>
                                        <div className='ms-5'>
                                            <p>{weatherData.wind_speed} kmph <img width="25" height="25" src={wind_icon} alt="light-rain-2--v1" /></p>
                                            <p>Wind Speed</p>
                                        </div>
                                        <div className='ms-5'>
                                            <p>{weatherData.precip} mm <img width="25" height="25" src="https://img.icons8.com/color/48/light-rain-2--v1.png" alt="light-rain-2--v1" /></p>
                                            <p>Precip</p>
                                        </div >
                                    </> : (weatherData.firstTime ? <div><h2>Hello, World !!</h2></div> : <div className='' >
                                        <h4 className='text-danger'>Something Went wrong</h4>
                                        <p>Please try again later....</p>
                                    </div>)


                                }
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Card

