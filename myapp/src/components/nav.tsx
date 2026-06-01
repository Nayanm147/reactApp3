import { Link } from 'react-router-dom';

type Props = {
    loggedIn?: boolean;
    onLogout?: () => void;
};

const Nav = ({ loggedIn = false, onLogout }: Props) => {
    return (
        <nav style={{ padding: '10px', backgroundColor: '#f0f0f0' }}>
            <Link to="/" style={{ margin: '0 10px', textDecoration: 'none', color: 'black' }}>
                Home
            </Link>
            <Link to="/about" style={{ margin: '0 10px', textDecoration: 'none', color: 'black' }}>
                About
            </Link>
            {/* not logged in */}
            {!loggedIn && (
                <Link to="/register" style={{ margin: '0 10px', textDecoration: 'none', color: 'black' }}>
                    Register
                </Link>
            )}
            {/* logged in */}
            {loggedIn && (
                <button style={{ marginLeft: 12 }} onClick={() => {
                    localStorage.removeItem('loggedIn');
                    onLogout && onLogout();
                }}>
                    Logout
                </button>
            )}
        </nav>
    );
};

export default Nav;