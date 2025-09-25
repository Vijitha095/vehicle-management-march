import React from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';
import { addService } from '../api/fetchApi';
import {toast} from 'react-toastify'

function AddService({id}) {

  const [service,setService]=useState({
    title:"",description:"",date:"",amount:""
  })
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const formSubmit=()=>{
      const {title,description,amount,date}=service
      if(!title || !description ||!amount || !date){
        toast("Invalid input")
      }
      else{
        addService(id,service).then((res)=>{
          console.log(res.data);
          toast("Service added")
          handleClose()
        })
      }
  }

  return (
    <div>
      <button className='btn btn-success' onClick={handleShow}>Add service</button>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Modal heading</Modal.Title>
        </Modal.Header>
        <Modal.Body>

          <FloatingLabel controlId="title" label="Title" className="mb-3">
            <Form.Control type="text" placeholder="....." onChange={(e)=>{setService({...service,title:e.target.value})}}/>
          </FloatingLabel>
          <FloatingLabel controlId="description" label="Description" className="mb-3">
            <Form.Control type="text" placeholder="....." onChange={(e)=>{setService({...service,description:e.target.value})}}/>
          </FloatingLabel>
          <FloatingLabel controlId="date" label="Date" className="mb-3">
            <Form.Control type="date" placeholder="....." onChange={(e)=>{setService({...service,date:e.target.value})}}/>
          </FloatingLabel>
          <FloatingLabel controlId="amount" label="Amount">
            <Form.Control type="number" placeholder="...." className="mb-3" onChange={(e)=>{setService({...service,amount:e.target.value})}}/>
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

export default AddService