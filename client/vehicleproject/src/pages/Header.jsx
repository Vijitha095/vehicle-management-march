import React from 'react'
import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';

function Header() {
  return (
    <div>
        <Navbar className="bg-info">
        <Container>
          <Navbar.Brand href="#home">
            <i class="fa-solid fa-truck fa-2xl"></i>
            Vehicle App
          </Navbar.Brand>
        </Container>
      </Navbar>
    </div>
  )
}

export default Header