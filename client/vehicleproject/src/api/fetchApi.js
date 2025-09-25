import commonApi from "./commonApi";

export const getAllServices=()=>{
    return commonApi("http://127.0.0.1:8000/service/","GET","","")
}

export const getAllCustomers=()=>{
    return commonApi("http://127.0.0.1:8000/customer/","GET","","")
}

export const listServices=(id)=>{
    return commonApi(`http://127.0.0.1:8000/customer/${id}/list_services/`,"GET","","")
}

export const getCustomer=(id)=>{
    return commonApi(`http://127.0.0.1:8000/customer/${id}/`,"GET","","")
}

export const addCustomer=(data,header)=>{
    return commonApi(`http://127.0.0.1:8000/customer/`,"POST",data,header)
}

export const addService=(id,data)=>{
    return commonApi(`http://127.0.0.1:8000/customer/${id}/add_service/`,"POST",data,"")
}

export const deleteCustomer=(id)=>{
    return commonApi(`http://127.0.0.1:8000/customer/${id}/`,"DELETE","","")
}

export const deleteService=(id)=>{
    return commonApi(`http://127.0.0.1:8000/service/${id}/`,"DELETE","","")
}

export const getService=(id)=>{
    return commonApi(`http://127.0.0.1:8000/service/${id}/`,"GET","","")
}

export const updateService=(id,data)=>{
    return commonApi(`http://127.0.0.1:8000/service/${id}/`,"PUT",data,"")
}