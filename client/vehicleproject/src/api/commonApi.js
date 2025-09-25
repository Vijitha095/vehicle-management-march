import axios from 'axios'

const commonApi=(url,method,data,header)=>{
    const config={
        method:method,
        url:url,
        data:data,
        headers:header?header:{'Content-type':"application/json"}
    }
    return axios(config)
}

export default commonApi