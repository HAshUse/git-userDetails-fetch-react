import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function Home() {

    const navigate = useNavigate();

    function handleClick() {
        navigate("/Git")
    }

  return (
    <div>
      <h2>Welcome to GitHub users Explorer</h2>
      <button className='home' onClick={handleClick}>Fetch Github Users</button>
    </div>
  )
}
