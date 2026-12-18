import React from 'react'

function Button({userID , userDelete}) {
  return (
    <td className="action-cell">
      <button className="btn btn-edit">Edit</button>
      <button onClick={() => userDelete(userID)} className="btn btn-delete">Delete</button>
    </td>
  )
}

export default Button

