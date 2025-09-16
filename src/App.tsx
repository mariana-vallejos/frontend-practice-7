import './App.css'
import UserCard from './components/UserCard'
import UserList from './components/UserList';

function App() {
  const handleUserClick = (userName: string) => {
    console.log(`Card clicked for ${userName}`);
  };

  return (
    <>
      <div className='cards'>
        <UserCard name='Aice' age={15} onClick={handleUserClick} />
      </div>

      <div className="userlist">
        <UserList/>
      </div>
    </>
  )
}

export default App
