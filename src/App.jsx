import React, { useState } from 'react'
import './App.css'
import Table from './assets/components/Table'
import {users as data} from "./assets/components/data.js"
import Modal from './assets/components/Modal.jsx'

function App() {
  let [users , setUsers] = useState(data)
  let [showModal , setShowModal] = useState(false)

  function userDelete(id){
    let newUsers = users.filter((user) => user.id !== id);
    setUsers(newUsers);
  }

  function addUser(newUser){
    setUsers([...users , newUser])
  }



  return (
    <>
    <div className="blok">
      <h1>
        Users
      </h1>

      <button onClick={() => setShowModal(true)}>Add User</button>
    </div>
      <Table users = {users} userDelete={userDelete}/>

      {
        showModal && <Modal  showModal = {setShowModal} addUser = {addUser}/>
      }
    </>
  )
}

export default App
