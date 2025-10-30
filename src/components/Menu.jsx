import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { useNavigate } from 'react-router'

const Menu = () => {
    let navigate = useNavigate();
return (
    <Navbar collapseOnSelect expand="lg" bg="white" theme-bs-theme="white">
      <Container>
        <Navbar.Brand onClick={() => navigate('/')}>Cooponlinemembership</Navbar.Brand>
        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link onClick={() => navigate('/home')}>Home</Nav.Link>
            <Nav.Link onClick={() => navigate('/member')}>Member</Nav.Link>
            <Nav.Link onClick={() => navigate('/payment')}>Payment</Nav.Link>
            <Nav.Link onClick={() => navigate('/service')}>Service</Nav.Link>
            <Nav.Link onClick={() => navigate('/transactions')}>Transactions</Nav.Link>
            <Nav.Link onClick={() => navigate('/user')}> User</Nav.Link>           
          </Nav>
          <Nav>
            <Nav.Link href="#deets">Settings</Nav.Link>
            <Nav.Link eventKey={2} href="#memes">
              log out
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default Menu