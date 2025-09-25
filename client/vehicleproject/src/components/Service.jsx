import React from 'react'
import AddService from './AddService'
import { listServices } from '../api/fetchApi'
import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getCustomer } from '../api/fetchApi'
import { deleteService } from '../api/fetchApi'
import { toast } from 'react-toastify'
import UpdateService from './UpdateService'

function Service() {

  const [allservices, setAllservices] = useState([])
  const [customer, setCustomer] = useState({})

  const { id } = useParams()

  useEffect(() => {
    listServices(id).then((res) => {
      console.log(res.data);
      setAllservices(res.data)
    })

    getCustomer(id).then((res)=>{
      console.log(res.data);
      setCustomer(res.data)
    })

  }, [])

  const serviceDelete=(id)=>{
    deleteService(id).then((res)=>{
      console.log(res.data);
      toast("Service deleted")
    })
  }


  return (
    <div className='d-flex flex-column w-100 justify-content-center align-items-center'>
      <div className='w-50 d-flex justify-content-center my-5'>
        <AddService id={id}/>
      </div>
      <div className='w-50 my-3'>
        <table className='table table-bordered table-striped'>
          <thead>
            <tr>
              <th>TITLE</th>
              <th>DESCRIPTION</th>
              <th>AMOUNT</th>
              <th>STATUS</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {
              allservices.length > 0 ?
                allservices.map((res) => (
                  <tr>
                    <td>{res.title}</td>
                    <td>{res.description}</td>
                    <td>{res.amount}</td>
                    <td>{res.status}</td>
                    <td>
                      <UpdateService id={res.id}/>
                      <button className='btn btn-danger' onClick={()=>{serviceDelete(res.id)}}>Delete</button>
                    </td>
                  </tr>
                ))
                : <h3>No sevices</h3>
            }
          </tbody>
        </table>
      </div>

      <h3 className='text-warning'>Total amount: {customer.total_amount}</h3>

    </div>

  )
}

export default Service