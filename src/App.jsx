import { Suspense } from 'react';
import './App.css'
import Users from './components/Users';
const UsersPromise = fetch('http://localhost:3000/users').then(res => res.json());

function App() {

  return (
    <>
      <h1>User management Application</h1>
      <Suspense fallback={<p>Loading users...</p>}>
      <Users UsersPromise = {UsersPromise}></Users> 
      </Suspense>
      
    </>
  )
}

export default App
