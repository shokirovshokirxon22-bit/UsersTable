import React, { useState } from 'react'
import './Table.css'
import {users} from "./data.js"

function Modal({showModal , addUser}) {

  function submitForm(e){
    e.preventDefault();

    let formdata = new FormData(e.target);

    let newUser = {
      id: users.length + 1,
      lastname: formdata.get("lastname"),
      name: formdata.get("name"),
      job: formdata.get("job"),
      age: formdata.get("age"),
    };

    addUser(newUser);
    e.target.reset();
    showModal(false);
    
  };
  

  
  return (
    <>
      <div className="modal-overlay">
  <div className="modal-content">
    <div className="modal-header">
      <h3>Foydalanuvchi</h3>
      <button onClick={() => showModal(false)} type="button" className="modal-close">&times;</button>
    </div>

    <form className="modal-form" onSubmit={submitForm}>
      <label>
        Name
        <input type="text" name="name" placeholder="Azizbek" required/>
      </label>

      <label>
        LastName
        <input type="text" name="lastname" placeholder="Karimov" required/>
      </label>

      <label>
        Job
        <input type="text" name="job" placeholder="Frontend Developer" required/>
      </label>

      <label>
        Age
        <input type="number" name="age" placeholder="25" min="1" max="120" required/>
      </label>

      <div className="modal-actions">
        <button type="button" className="btn btn-cancel" onClick={() => showModal(false)}>Bekor qilish</button>
        <button type="submit" className="btn btn-save">Saqlash</button>
      </div>
    </form>
  </div>
</div>

    </>
  )
}

export default Modal
