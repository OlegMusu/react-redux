import { useSelector, useDispatch } from "react-redux";
import { deleteCard, addCard } from "../redux/actions";
import { useState } from "react";
import { nanoid } from "nanoid";

import "./ContactList.css";

export default function ContactList() {
  const [name, setName] = useState("");
  const [number, setNumber] = useState("");
  const [filter, setFilter] = useState("");

  const cards = useSelector((state) => state.cards);
  const filteredContacts = cards.filter((contact) =>
    contact.name.toLowerCase().includes(filter.toLowerCase()),
  );
  const dispatch = useDispatch();
  const handleSubmit = (event) => {
    event.preventDefault();
    if (!name || !number) {
      return;
    }
    dispatch(
      addCard({
        id: nanoid(),
        name,
        number,
      }),
    );
    setName("");
    setNumber("");
  };
  return (
    <>
      <div className="contact-container">
        <h1 className="contact-title">Phonebook</h1>
        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            className="contact-input"
            type="text"
            placeholder="Enter name"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
          <input
            className="contact-input"
            type="text"
            placeholder="Enter phone number"
            value={number}
            onChange={(event) => setNumber(event.target.value)}
          />
          <button className="add-button" type="submit">
            Add contact
          </button>
        </form>
        <input
          className="contact-input search-input"
          onChange={(evt) => setFilter(evt.target.value)}
          value={filter}
          type="text"
          placeholder="Search contact..."
        />
        {filteredContacts.length > 0 ? (
          <ul className="contact-list">
            {filteredContacts.map((contact) => (
              <li className="contact-item" key={contact.id}>
                <div className="contact-info">
                  <h2>{contact.name}</h2>
                  <p>{contact.number}</p>
                </div>
                <button
                  className="delete-button"
                  type="button"
                  onClick={() => dispatch(deleteCard(contact.id))}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="empty-message">No contacts found</p>
        )}
      </div>
    </>
  );
}
