import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from 'axios';

function Users() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);


    useEffect(() => {
        axios.get("https://jsonplaceholder.typicode.com/users")
        .then(response => {
            setUsers(response.data);
            setLoading(false);
        })
        .catch(error => {
            setError(`Failed to fetch users: ${error.message}`);
            setLoading(false);
        });
    }, []);
    if (loading) return <p>Loading users...</p>;
    if (error) return <p>{error}</p>

    return (
      <div>
        <h2>User List</h2>
        <ul>
          {users.map((user) => (
            <li key={user.id}>
              <P><b>Name:</b> {user.name}</P>
              <P><b>Email:</b> {user.email}</P>
              <P><b>Phone:</b> {user.phone}</P>
              <Link to={`/user-todos/${user.id}`}>Todo List</Link>
            </li>
          ))}
        </ul>
      </div>
    );

}


export default Users