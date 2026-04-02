import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUsers, addUser, deleteUser } from '../store/actions/usersActions';
import { Button, TextField } from '@mui/material';

export default function Users() {
  const dispatch = useDispatch();

  const users = useSelector((state) => state.users.list);
  const loading = useSelector((state) => state.users.loading);

  const [name, setName] = useState('');

  useEffect(() => {
    dispatch(fetchUsers());
  }, []);

  const handleAdd = () => {
    dispatch(addUser({ name }));
    setName('');
  };

  return (
    <div>
      <TextField
        placeholder='User Name'
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <Button onClick={handleAdd}>Add</Button>

      {loading && <p>Loading...</p>}

      {users.map((user, index) => (
        <div key={index}>
          <p>{user.name}</p>
          <button onClick={() => dispatch(deleteUser(user.id))}>Delete</button>
        </div>
      ))}
    </div>
  );
}
