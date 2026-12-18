import React from 'react'
import './Table.css'

function Modal({showModal}) {
  return (
    <>
      <div class="modal-overlay">
  <div class="modal-content">
    <div class="modal-header">
      <h3>Foydalanuvchi</h3>
      <button onClick={() => showModal(false)} type="button" class="modal-close">&times;</button>
    </div>

    <form class="modal-form">
      <label>
        Name
        <input type="text" name="name" placeholder="Azizbek" required />
      </label>

      <label>
        LastName
        <input type="text" name="lastname" placeholder="Karimov" required />
      </label>

      <label>
        Job
        <input type="text" name="job" placeholder="Frontend Developer" required />
      </label>

      <label>
        Age
        <input type="number" name="age" placeholder="25" min="1" max="120" required />
      </label>

      <div class="modal-actions">
        <button type="button" class="btn btn-cancel" onClick={() => showModal(false)}>Bekor qilish</button>
        <button type="submit" class="btn btn-save">Saqlash</button>
      </div>
    </form>
  </div>
</div>

    </>
  )
}

export default Modal
