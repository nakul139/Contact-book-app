import { useState, useEffect } from "react";
import API from "./services/api";
import ContactForm from "./components/ContactForm";
import ContactList from "./components/ContactList";
import Pagination from "./components/Pagination";

function App() {
  const [contacts, setContacts] = useState([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const limit = 5;

  useEffect(() => {
    const fetchContacts = async () => {
      const res = await API.get(`/contacts?page=${page}&limit=${limit}`);
      setContacts(res.data.contacts);
      setTotal(res.data.total);
    };
    fetchContacts();
  }, [page]);

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-center mb-6">📒 Contact Book</h1>
      <ContactForm setContacts={setContacts} />
      <ContactList contacts={contacts} setContacts={setContacts} />
      <Pagination page={page} setPage={setPage} total={total} limit={limit} />
    </div>
  );
}

export default App;
