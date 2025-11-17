// src/App.jsx

import { Route, Routes } from "react-router"
import Navbar from "./components/Navbar/Navbar";
import MailboxDetails from "./components/MailboxDetails/MailboxDetails";
import MailboxForm from "./components/MailboxForm/MailboxForm";
import MailboxList from "./components/MailboxList/MailboxList";
import Home from "./components/Home/Home"
import { useState } from "react";
import { useParams } from "react-router";
const App = () => {
  const [mailboxes,setMailboxes] = useState([]);
  return (
  <>
    
    <Navbar/>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/mailboxes" element={<MailboxList mailboxes={mailboxes}/>}/>
      <Route path="/new-mailbox" element={<MailboxForm mailboxes={mailboxes} setMailboxes={setMailboxes}/>}/>
      <Route path="/mailboxes/:mailboxId" element={<MailboxDetails mailboxes={mailboxes}/>}/>
    </Routes>
  </>
  
);
};

export default App;
