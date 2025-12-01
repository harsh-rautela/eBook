import axios from 'axios';
import {API_PATHS} from './apiPaths'

const aixosInstance = axios.create({
    baseURL: "http://localhost:8000",
    timeout: 80000,
    headers:{
        'Content-Type':'application/json',
        Accept: 'application/json',
    }
});
aixosInstance.interceptors.request.use(
    (config)=>{
        const accessToken = localStorage.getItem("token");
        if(accessToken){
            config.headers.Authorization = `Bearer ${accessToken}`;
        }
        return config;
},(error)=>{
    return Promise.reject(error);
});
aixosInstance.interceptors.response.use((response)=>{
    return response;
},(error)=>{
    if(error.response){
        if(error.response?.status === 500){
            console.error("Server Error. Please try again later.");
        }
        else if(error.code === "ECONNABORTED"){
            console.log("Request timeout. Please try again.");
        }
        return   Promise.reject(error);
    }
});
export default aixosInstance;