import React, { useState } from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import AddCustomer from './AddCustomer';
import { Link } from 'react-router-dom';
import { getAllCustomers } from '../api/fetchApi';
import { useEffect } from 'react';
import { deleteCustomer } from '../api/fetchApi';
import { toast } from 'react-toastify';
import { customerContext } from '../ContextApi';
import { useContext } from 'react';

function Customers() {

    const [customer, setCustomers] = useState([])

    const {customerContextData}=useContext(customerContext)

    useEffect(() => {
        getAllCustomers().then((res) => {
            console.log(res.data);
            setCustomers(res.data)
        })
    }, [customerContextData])


    const customerDelete=(id)=>{
        deleteCustomer(id).then((res)=>{
            console.log(res.data);
            toast("Customer deleted")
        })
    }

    return (
        <div className='m-5 row'>
            <div className='col'>
                <AddCustomer />
            </div>
                {
                    customer.length > 0 ?
                        customer.map((res) => (
                            <div className='col'>
                            <Card style={{ width: '18rem' }}>
                                <Card.Img variant="top" src={res.image} />
                                <Card.Body>
                                    <Card.Title>{res.vehicle_no}</Card.Title>
                                    <Card.Text>
                                        <h6>Customer name:{res.customer_name}</h6>
                                        <h6>Contact No:{res.phone}</h6>
                                    </Card.Text>
                                    <Link to={`/service/${res.id}`} className='btn btn-primary'>View All services</Link>
                                    <button className='btn btn-danger' onClick={()=>{customerDelete(res.id)}}>Delete</button>
                                </Card.Body>
                            </Card>
                               </div>
                        ))
                        : <h4>No customers</h4>
                }
         
        </div>
    )
}

export default Customers