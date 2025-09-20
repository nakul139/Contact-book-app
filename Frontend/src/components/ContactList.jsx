import API from "../services/api";

function ContactList({ contacts, setContacts }) {
  const handleDelete = async (id) => {
    try {
      await API.delete(`/contacts/${id}`);
      setContacts((prev) => prev.filter((c) => c._id !== id));
    } catch (error) {
      alert("Error deleting contact", error);
    }
  };

  return (
    <div className="contact-list mb-6">
      {contacts.length === 0 ? (
        <p className="text-gray-500 text-center">No contacts found</p>
      ) : (
        <ul className="grid gap-4 md:grid-cols-2">
          {contacts.map((contact) => (
            <li
              key={contact._id}
              className="flex justify-between items-center p-4 border rounded-md shadow-sm bg-white"
            >
              <div>
                <h3 className="font-semibold text-lg">{contact.name}</h3>
                <p className="text-sm text-gray-600">{contact.email}</p>
                <p className="text-sm text-gray-600">{contact.phone}</p>
              </div>
              <button
                onClick={() => handleDelete(contact._id)}
                className="bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600 transition"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ContactList;
