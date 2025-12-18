
import './List.css'

type UserProps  = {
    id: string;
    name: string;
}

type ListProps = {
    users: UserProps[];
    onClick: (userId: string)=>void;
    selectedUserId: string|null;
}


export function List({users, onClick, selectedUserId}:ListProps) {
    return (
        <>
        <ul className='userList'>
            {users.map(user=>(
                <li 
                onClick={() => onClick(user.id)} 
                className={`userList__person ${selectedUserId === user.id ? 'userList__selected' : ''}`} 
                id={user.id} 
                key={user.id}
                >{user.name}</li>
            ))}
        </ul>
        
        </>
    )
}