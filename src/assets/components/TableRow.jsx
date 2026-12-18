import React from 'react'
import './Table.css'
import Button from './Button.jsx'

function TableRow({user , userDelete}) {
  return (
    <tr className="table-row">
      <td>{user.id}</td>
      <td>{user.name}</td>
      <td>{user.lastname}</td>
      <td>{user.age}</td>
      <td>{user.job}</td>
      <Button userID = {user.id} userDelete = {userDelete}/>
    </tr>
  )
}

export default TableRow
