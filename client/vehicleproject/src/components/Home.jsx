import React from 'react'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { Link } from 'react-router-dom';
import { getAllServices } from '../api/fetchApi';
import { useEffect, useState } from 'react';

function Home() {

    const [allservice, setService] = useState([])

    useEffect(() => {
        getAllServices().then((res) => {
            console.log(res.data);
            const allServices = res.data

            const current_date = new Date
            console.log(current_date);
            const current_year = current_date.getFullYear()
            const current_month = current_date.getMonth() + 1
            const final_month = current_month.toString().padStart(2, 0)
            const current_day = current_date.getDate()
            const final_date = current_day.toString().padStart(2, 0)
            const final = `${current_year}-${final_month}-${final_date}`
            console.log(final);

            const services = allServices?.filter((service) => (service.date == final))
            console.log(services);
            setService(services)
        })
    }, [])

    return (
        <div>
            <Container>
                <Row>
                    <Col sm={3}>
                        <Link to={'customer'} className='btn btn-primary my-5'>Customer</Link>
                    </Col>
                    <Col sm={9}>
                    <h1>Today's Chart</h1>
                        <table className='table table-bordered table-striped'>
                            <thead>
                                <tr>
                                    <th>Customer name</th>
                                    <th>Vehicle No</th>
                                    <th>Phone</th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    allservice.length > 0 ?
                                        allservice.map((serv) => (
                                            <tr>
                                                <td>{serv.customer.customer_name}</td>
                                                <td>{serv.customer.vehicle_no}</td>
                                                <td>{serv.customer.phone}</td>
                                                <td>
                                                    <Link to={`service/${serv.customer.id}`} className='btn btn-info'>Services</Link>
                                                </td>
                                            </tr>
                                        ))

                                        : <h4>No services for today</h4>
                                }
                            </tbody>
                        </table>
                    </Col>
                </Row>
            </Container>
        </div>
    )
}

export default Home