import React ,{ useCallback, useState ,useEffect} from 'react'
import Card from './Card'
import 'react-toastify/dist/ReactToastify.css';
import {ToastContainer, toast} from 'react-toastify';
import Loader from "../Loader";
import { weather_api_key } from '../../constants/constant';
import { useNavigate } from 'react-router-dom';
 

const Search = () => {
    const [searchVal,setSearchVal] = useState('')
    const [wheatherdata,setWeatherData] = useState({firstTime : true})
    const [isLoading, setIsLoading] = useState(false);
    const [isError, setIsError] = useState("");
    const navigate = useNavigate()
    const getAuthanticate = () =>{
        const login = localStorage.getItem('isLoginedIn')
        if(!login){
            navigate('/login')
        }
    }
    
      useEffect(() => {
        getAuthanticate()
      
      },[])

    const notify = (msg, type = 'info')=>{
        const fn = toast[type] || toast;
        fn(msg, { pauseOnHover: true });
    } 
    const fetchWithTimeout = async (url, options = {}, timeout = 12000) => {
        const controller = new AbortController();
        const id = setTimeout(() => controller.abort(), timeout);
        try {
            const res = await fetch(url, { ...options, signal: controller.signal });
            return res;
        } finally {
            clearTimeout(id);
        }
    };

    const getWeatherData = async(e) => {
        e.preventDefault()
        const q = searchVal.trim();
        if (!q) {
            setIsError("Please enter a city");
            notify("Please enter a city", 'warning');
            return;
        }
        setIsError("");
        setIsLoading(true)
        try {
            const url = `http://api.weatherstack.com/current?access_key=${weather_api_key}&query=${encodeURIComponent(q)}`;
            const response = await fetchWithTimeout(url, { redirect: "manual" }, 12000);
            const data = await response.json();
            if (!response.ok) {
                throw new Error("Network error");
            }
            if (!data || data.success === false || !data.current || !data.location) {
                const msg = data && data.error && data.error.info ? data.error.info : "Unable to fetch weather";
                throw new Error(msg);
            }
            const { wind_speed, humidity, temperature, uv_index, pressure: air_pressure, precip } = data.current;
            const weather = data.current.weather_descriptions && data.current.weather_descriptions[0] ? data.current.weather_descriptions[0] : "";
            const weather_icon = data.current.weather_icons && data.current.weather_icons[0] ? data.current.weather_icons[0] : "";
            const { country, localtime, region, timezone_id: timezone, name: city } = data.location;
            const newWeatherData = { weather, weather_icon, wind_speed, humidity, temperature, uv_index, air_pressure, country, localtime, region, timezone, precip, city, firstTime: false, success: true };
            setWeatherData(newWeatherData);
        } catch (err) {
            notify('Something went wrong', 'error');
            setWeatherData({ firstTime: false, success: false });
        } finally {
            setIsLoading(false);
        }
    }


    return (
        <>
        {
            isLoading ? <Loader /> : ''
        }
            <div className="mt-5">
                <div className="d-flex justify-content-center w-100">
                    <form className="d-flex  w-25" role="search" onSubmit={getWeatherData}>
                        <input className="form-control me-2 border" type="search" value={searchVal} onChange={(ev)=> setSearchVal(ev.target.value)} placeholder="Search city..." aria-label="Search" disabled={isLoading} aria-invalid={Boolean(isError)} />
                        <button className="btn btn-outline-primary" type="submit" onClick={(e)=>getWeatherData(e)} disabled={isLoading || !searchVal.trim()}>Search</button>
                    </form>
                </div>               
            </div>
            <Card weatherData={wheatherdata} />
            <ToastContainer position="top-center" autoClose={2500} hideProgressBar={false} newestOnTop closeOnClick rtl={false} pauseOnFocusLoss draggable pauseOnHover theme="colored" />
        </>
    )
}

export default Search
