import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'

export default function viewUser({ }) {

  // const location = useLocation();
  // const user = location.state?.user;

  const { username } = useParams();
  const navigate = useNavigate();

  // const[followers,setFollowers] = useState(0);
  // const[following,setFollowing] = useState(0);
  // const[repos,setRepos] = useState(0);
  const [user, setUser] = useState([]);

  useEffect(() => {

    if (username) {

      fetch(`https://api.github.com/users/${username}`)
        .then((response) => response.json())
        .then(data => {
          console.log(data)
          setUser(data);
        })
        .catch((err) => console.error("Error fetching user:", err));

    }
  }, [username])
  if (!user) {
    return <div>User data not found </div>
  }

  function handleClick() {
    navigate(-1)
  }

  return (
    <div>
      <button className='back' onClick={handleClick}>⬅ Back</button>
      <div className='login'>
        <img src={user.avatar_url} alt="user" />
        <p>Followers: {user.followers}</p>
        <p>Following: {user.following}</p>
        <p> Public Repos: {user.public_repos}</p>
        <a href={user.html_url}>visit Github profile</a>
      </div>
    </div>
  )
}