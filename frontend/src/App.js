import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [notes, setNotes] = useState([]);
  const [newNote, setNewNote] = useState('');

  useEffect(() => {
    fetch('http://localhost/api/notes.php')
      .then(res => res.json())
      .then(data => setNotes(data));
  }, []);

  const addNote = () => {
    fetch('http://localhost/api/notes.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ note: newNote })
    }).then(() => {
      setNotes([...notes, newNote]);
      setNewNote('');
    });
  };

  return (
    <div className="App">
      <h1>Tasks</h1>
      <input
        type="text"
        value={newNote}
        onChange={(e) => setNewNote(e.target.value)}
        placeholder="Write your task"
      />
      <button onClick={addNote}>Add</button>
      <ul>
        {notes.map((note, index) => (
          <li key={index} className="note-item">{note}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
