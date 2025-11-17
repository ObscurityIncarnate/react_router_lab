import { Link } from "react-router";

const MailboxList =({mailboxes})=>{
    return (
        <>
        <h1>Mailbox List</h1>
        <ul>
            {mailboxes.map((mailbox)=>{
                return(
                    <li>
                        <Link key={mailbox._id} to={"/mailboxes/"+ mailbox._id}>Mailbox {mailbox._id}</Link>
                    </li>
                    
                )
            })}
        </ul>
        
        </>
    )
}

export default MailboxList;