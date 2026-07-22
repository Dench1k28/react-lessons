import React, {useEffect, useState} from 'react';
import {IUser} from "../../models/IUser.ts";
const UsersComponent =() =>{
    const [users, setUsers] = useState<IUser[]>([]);
}
    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/users')
            .then(value => value.json())
            .then(response => {
                setUsers(response);
            });

    return (
        <div>
            {
                users.map(user => <UserComponent key={user.id} item{user}/>)
            }
        </div>
    );
};
export default UsersComponent;