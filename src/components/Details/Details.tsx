import './Details.css';

import defaultAvatar from '../../assets/avatar.jpeg';

type UserDetails = {
    city: string;
    company: string;
    position: string;
};

export type UserDetailProps = {
    id: string;
    name: string;
    avatar: string;
    details: UserDetails
};

type DetailsProps = {
    user: UserDetailProps;
};

export function Details({ user }: DetailsProps) {
    return (
        <div className='details'>
            <div key={user.id}>
                <img src={user.avatar} onError={(e) => { 
                        e.currentTarget.src = defaultAvatar;
                    }} width={256}/>
            </div>
            <h2>{user.name}</h2>
            <p>City: {user.details.city}</p>
            <p>Company: {user.details.company}</p>
            <p>Position: {user.details.position}</p>
        </div>
    );
}
