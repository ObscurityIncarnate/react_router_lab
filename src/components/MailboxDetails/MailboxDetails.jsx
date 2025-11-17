import { useParams } from "react-router";
const MailboxDetails = ({mailboxes})=>{
    const {mailboxId} = useParams();
    const id = Number(mailboxId)
    console.log(typeof id)
    const mailbox = mailboxes[id]
    console.log(mailbox)
    return (
        <>
        <h1>Mailbox {mailboxId}</h1>
        <h3>Details</h3>
        <p> Boxholder: {mailbox.boxOwner}</p>
        <p>Box Size: {mailbox.boxSize}</p>
        </>
    )
}

export default MailboxDetails;