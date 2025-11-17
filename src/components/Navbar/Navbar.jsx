import { Link } from "react-router"
import './Navbar.css'
const Navbar =()=>{

    return (
        <header>
            <ul>
                <li>
                    <Link to="/">Home</Link>
                </li>
                <li>
                    <Link to="/mailboxes">Mailboxes</Link>
                </li>
                <li>
                    <Link to="/new-mailbox">New Mailbox</Link>
                </li>
                
                
                
            </ul>            
        </header>
        
    )
}

export default Navbar