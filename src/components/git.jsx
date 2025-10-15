import React, { useEffect } from 'react'
import { useState } from 'react'
import "../App.css"
import { useNavigate } from 'react-router-dom';

export default function git() {

    const navigate = useNavigate();

    const [data, setData] = useState([]);
    const [load, setLoad] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {

        fetch("https://api.github.com/users")
            .then(response => {
                if (!response.ok) {
                    throw new Error(`HTTP error Status: ${response.status}`)
                }
                return response.json()
            })
            .then(data => {
                setData(data)
                setError(null);
            })
            .catch(err => {
                setError(err.message);
                setData([]);
            })
            .finally(() => {
                setLoad(false)
            });
    }, [])

    function handleClick(user) {
        navigate(`/viewUsers/${user.login}`)
    }

    if (load) {
        return <div>Loading...</div>
    }
    if (error) {
        return <div>Error: {error}</div>
    }

    return (
        <div>
            <h2>Github Users</h2>
            {
                data.map((item, index) =>
                    <div className='userData' key={index}>
                        <div className='gitUser'>
                            <img src={item.avatar_url}></img>
                            <p>{item.login}</p>
                        </div>
                        <button className='view' onClick={() => handleClick(item)}>View Details</button>
                    </div>
                )}
        </div>
    )
}
