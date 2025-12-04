import { Link } from "react-router-dom";

export default function TopNav() {
  return (
    <div>
        <nav>
            <ul>
                <li><Link to='/'>Home</Link></li>
                <li><Link to='/login'>Login</Link></li>
                <li><Link to='/employees'>Employees</Link></li>
                {/* <li><Link to='/employee/:id'>Employee</Link></li> */}
            </ul>
        </nav>
    </div>
  )
}
