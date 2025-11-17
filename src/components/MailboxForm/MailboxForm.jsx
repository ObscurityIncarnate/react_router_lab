import { useNavigate } from "react-router";

const MailboxForm =({mailboxes, setMailboxes})=>{
    const navigate = useNavigate();
    const createMailbox =(e)=>{
        e.preventDefault();
        const name =  e.target[0].value;
        const size = e.target[1].value;
        const mailbox = {
            _id: mailboxes.length,
            boxOwner: name,
            boxSize: size
        }
        const newMailbox =  [...mailboxes, mailbox ]
        setMailboxes(newMailbox);
        
        navigate("/mailboxes")
    }
    return (
        <>
        <h1>New Mailbox</h1>
        <form  onSubmit={createMailbox}>
            <label>Enter a Boxholder:</label>
            <input type="text"placeholder="Boxholder name" />
            <label>Enter a Box Size:</label>
            <select> 
                <option value="small">Small</option>
                <option value="medium">Medium</option>
                <option value="large">Large</option>
            </select>
            <button type="submit">Submit</button>            
        </form>

        </>
    )
}

export default MailboxForm;