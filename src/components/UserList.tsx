import { useEffect, useState } from 'react'
type User = {
    id: number
    name: string
}

const UserList = () => {
    const [users, setUsers] = useState<Array<User>>([])
    const [isLoading, setIsLoading] = useState(true)

    const fetchUsers = async () => {
        try {
        const res = await fetch('https://jsonplaceholder.typicode.com/users');
        const data = await res.json();
        console.log(data)
        setUsers(data);
      } catch (error) {
        console.error('Error fetching users:', error);
      } finally {
        setIsLoading(false);
      }
    }

    useEffect(() => {
        fetchUsers()
    }, [])

    return (
        <>
        {isLoading && <p>Loading...</p>}
        <ul>
            {users.map((user) => (
                <li key={user.id}>{user.name}</li>
            ))}
        </ul>
        </>
    )
}

export default UserList