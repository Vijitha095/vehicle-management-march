import React from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';
import { addCustomer } from '../api/fetchApi';
import {toast} from 'react-toastify'
import { customerContext } from '../ContextApi';
import { useContext } from 'react';

function AddCustomer() {

    const [customer,setCustomer]=useState({
        customer_name:"",phone:"",vehicle_no:"",image:""
    })
    const [show, setShow] = useState(false);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    console.log(customer);

    const {setCustomerContextData}=useContext(customerContext)

    const formSubmit=()=>{
        const {customer_name,vehicle_no,phone,image}=customer

        if(!customer_name || !vehicle_no || !phone || !image){
            handleClose()
            toast("Invalid input")
        }
        else{
            const header={
                "Content-type":"multipart/form-data"
            }

            const formdata=new FormData
            formdata.append("customer_name",customer.customer_name)
            formdata.append("vehicle_no",customer.vehicle_no)
            formdata.append("phone",customer.phone)
            formdata.append("image",customer.image)

            addCustomer(formdata,header).then((res)=>{
                console.log(res.data);
                handleClose()
                toast("Customer added")
                setCustomerContextData(res)
            })
        }
    }
    

    return (
        <div>
            <button onClick={handleShow} className='btn btn-warning'>Add customer</button>

            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>Modal heading</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    
                    <FloatingLabel controlId="customer_name" label="Customer name" className="mb-3">
                        <Form.Control type="text" placeholder="....." onChange={(e)=>{setCustomer({...customer,customer_name:e.target.value})}}/>
                    </FloatingLabel>
                    <FloatingLabel controlId="vehicle_no" label="Vehicle no" className="mb-3">
                      <Form.Control type="text" placeholder="....." onChange={(e)=>{setCustomer({...customer,vehicle_no:e.target.value})}}/>
                    </FloatingLabel>
                    <FloatingLabel controlId="phone" label="Phone" className="mb-3">
                        <Form.Control type="text" placeholder="....." onChange={(e)=>{setCustomer({...customer,phone:e.target.value})}}/>
                    </FloatingLabel>
                    <FloatingLabel controlId="image" label="Image">
                      <Form.Control type="file" placeholder="...." className="mb-3" onChange={(e)=>{setCustomer({...customer,image:e.target.files[0]})}}/>
                    </FloatingLabel>

                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>
                        Close
                    </Button>
                    <Button variant="primary" onClick={()=>{formSubmit()}}>
                        Save Changes
                    </Button>
                </Modal.Footer>
            </Modal>

        </div>
    )
}

export default AddCustomer