import {Link} from 'react-router-dom';
function Navbar () {
    return (
        <nav>           
            <Link to="/">Home</Link>
            <Link to="/Students">Students</Link>
            <Link to="/Contact">Contact</Link>
            <Link to="/Courses">Courses</Link>            
        </nav>
    );
}
export default Navbar;