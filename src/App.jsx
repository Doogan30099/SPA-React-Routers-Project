import {Routes, Route} from 'react-router-dom'
import HomePage from './components/HomePage';
import Users from './components/Users'
import UserToDos from './components/UserToDos';
import NavBar from './components/NavBar';
import NotFound from './components/NotFound';

function App() {
  return (
    <>
    <NavBar />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path='/Users' element={ <Users />} />
        <Route path='/User-todos/:userId' element={ <UserToDos />} />
        <Route path='*' element={<NotFound />}></Route>
      </Routes>
    </>
  );
}
export default App
