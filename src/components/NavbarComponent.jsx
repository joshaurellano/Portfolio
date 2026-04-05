import React from 'react'
import { Navbar, Container, Nav, Image } from 'react-bootstrap'
import icon from '../assets/meh_cartoon.jpg'
function NavbarComponent() {
  return (
    <div>
      <Navbar>
        <Container>
          <Navbar.Brand>
            <div style={{display:'flex', gap:10}}>
              <Image src={icon}
              roundedCircle
              width='30px'
              height='30px'
              />

              <span style={{color:'white'}}>
                Joshua Anthony S. Aurellano
              </span>
             </div>
            </Navbar.Brand>
          <Nav className="justify-content-end">
            <Nav.Link style={{color:'white'}}>Home</Nav.Link>
            <Nav.Link style={{color:'white'}}>Projects</Nav.Link>
            <Nav.Link style={{color:'white'}}>Services</Nav.Link>
            <Nav.Link style={{color:'white'}}>Resume</Nav.Link>
          </Nav>
        </Container>
        
      </Navbar>
    </div>
    
  )
}

export default NavbarComponent

