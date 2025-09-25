import React from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';
import { getService } from '../api/fetchApi';
import { useEffect } from 'react';
import { updateService } from '../api/fetchApi';
import { toast } from 'react-toastify';

function UpdateService({id}) {

    const [service,setService]=useState({
        title:'',description:"",date:"",amount:"",status:""
    })

    const [show, setShow] = useState(false);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);


    useEffect(()=>{
        getService(id).then((res)=>{
            console.log(res.data);
            setService(res.data)
        })
    },[])


    const formSubmit=()=>{
        const {title,description,date,amount,status}=service
        if(!title || !description || !date || !amount || !status){
            toast("Invalid input")
        }
        else{
            updateService(id,service).then((res)=>{
                console.log(res.data);
                toast("Data updated")
                handleClose()
            })
        }
    }


    return (
        <>
            <button className='btn btn-info' onClick={handleShow}>Update</button>

            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>Modal heading</Modal.Title>
                </Modal.Header>
                <Modal.Body>

                    <FloatingLabel controlId="title" label="Title" className="mb-3">
                        <Form.Control type="text" placeholder="....." onChange={(e) => { setService({ ...service, title: e.target.value }) }} value={service.title}/>
                    </FloatingLabel>
                    <FloatingLabel controlId="description" label="Description" className="mb-3">
                        <Form.Control type="text" placeholder="....." onChange={(e) => { setService({ ...service, description: e.target.value }) }} value={service.description}/>
                    </FloatingLabel>
                    <FloatingLabel controlId="date" label="Date" className="mb-3">
                        <Form.Control type="date" placeholder="....." onChange={(e) => { setService({ ...service, date: e.target.value }) }} value={service.date}/>
                    </FloatingLabel>
                    <FloatingLabel controlId="amount" label="Amount">
                        <Form.Control type="number" placeholder="...." className="mb-3" onChange={(e) => { setService({ ...service, amount: e.target.value }) }} value={service.amount}/>
                    </FloatingLabel>
                    <Form.Select aria-label="Default select example" onChange={(e)=>{setService({...service,status:e.target.value})}}>
                        <option value={'pending'}>pending</option>
                        <option value={"completed"}>completed</option>
                    </Form.Select>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>
                        Close
                    </Button>
                    <Button variant="primary" onClick={() => { formSubmit() }}>
                        Save Changes
                    </Button>
                </Modal.Footer>
            </Modal>
        </>
    )
}

export default UpdateService