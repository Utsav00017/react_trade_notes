import React from 'react'
import { Container, Navbar } from 'react-bootstrap';

function Header() {
    return (
        <>
            <Navbar fixed='top' style={{ backgroundImage:"linear-gradient(to right, #3C3D37,  #021526, #3C3D37 )"}}>
                <Container className='container-fluid' style={{ alignItems: "center", justifyContent: "center" }}>
                    <Navbar.Brand style={{ cursor: "pointer" , color:"white"}}>
                        <img
                            alt=""
                            src="https://react-bootstrap.netlify.app/img/logo.svg"
                            width="30"
                            height="30"
                            className="d-inline-block align-top"
                            fill="red"
                        />{' '}
                        React Bootstrap
                    </Navbar.Brand>
                </Container>
            </Navbar>
           
        </>
    )
}

export default Header