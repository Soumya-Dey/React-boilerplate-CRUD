import { Routes, Route, Link } from 'react-router-dom';
import { Container, AppBar, Toolbar, Typography, Button } from '@mui/material';
import Home from './pages/Home';
import Users from './pages/Users';

export default function App() {
  return (
    <>
      <AppBar position='static' color='default'>
        <Toolbar>
          <Typography variant='h6' sx={{ flexGrow: 1 }}>
            Interview App
          </Typography>
          <Button component={Link} to='/'>
            Home
          </Button>
          <Button component={Link} to='/users'>
            Users
          </Button>
        </Toolbar>
      </AppBar>

      <Container sx={{ padding: '2rem 6rem' }}>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/users' element={<Users />} />
        </Routes>
      </Container>
    </>
  );
}
