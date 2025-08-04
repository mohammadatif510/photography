import '../../../css/navbar.css';
import { Link, router } from '@inertiajs/react';
import Nav from 'react-bootstrap/Nav';
import { route } from 'ziggy-js';

export default function Navbar() {
    const handleLogout = () => {
        router.post(route('logout'));
    };

    return (
        <div className="navbar-container">
            <Nav className="glow-navbar justify-content-center">
                <Nav.Item>
                    {/* Use Nav.Link with 'as={Link}' and 'href' becomes 'to' for Inertia */}
                    <Nav.Link as={Link} className="nav-glow-link" href={route('dashboard')}>Home</Nav.Link>
                </Nav.Item>
                <Nav.Item>
                    {/* Same for Customer link */}
                    <Nav.Link as={Link} className="nav-glow-link" href={route('customer')}>Customer</Nav.Link>
                </Nav.Item>
                <Nav.Item>
                    <Nav.Link as={Link} className="nav-glow-link" href={ route('album') }>Album</Nav.Link>
                </Nav.Item>
                <Nav.Item>
                    <Nav.Link className="nav-glow-link">Package</Nav.Link>
                </Nav.Item>
                <Nav.Item>
                    <Nav.Link className="nav-glow-link" onClick={handleLogout}>Logout</Nav.Link>
                </Nav.Item>
            </Nav>
        </div>
    );
}