import React, { use } from 'react';

const UsersComponent = ({ UsersPromise }) => {
  const users = use(UsersPromise);

  const handleAddUser = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const user = { name, email };
    console.log(user);

    // Create user on the server
    fetch('http://localhost:3000/users', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(user)
    })
      .then((res) => res.json())
      .then((data) => {
        console.log('Data after post:', data);
      })
      .catch((error) => {
        console.error('Error posting user:', error);
      });
  };

  return (
    <div>
      <form onSubmit={handleAddUser}>
        <input name="name" type="text" placeholder="Name" required />
        <br />
        <input name="email" type="email" placeholder="Email" required />
        <br />
        <input type="submit" value="Add User" />
      </form>

      <div>
        {users &&
          users.map((user) => (
            <p key={user.id}>
              {user.name} : {user.email}
            </p>
          ))}
      </div>
    </div>
  );
};

export default UsersComponent;
