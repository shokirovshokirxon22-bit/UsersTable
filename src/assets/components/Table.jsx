import React from 'react'
import './Table.css'
import TableRow from './TableRow'

function Table({users , userDelete}) {
  return (
   <>
     <div className="table-wrapper">
      <table className="data-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>LastName</th>
            <th>Age</th>
            <th>Job</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users && users.map((user) => (
            <TableRow key={user.id} user={user} userDelete={userDelete} />
          ))}
        </tbody>
      </table>
    </div>

   </>
  )
}

export default Table
