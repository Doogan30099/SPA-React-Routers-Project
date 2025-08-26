import {Routes, Route} from 'react-router-dom'
import HomePage from './components/HomePage';
import Users from './components/Users'

function App() {
  return (
    <>

      <Routes>
        <Route Path="/" element={<HomePage />} />
        < Route path='/users' element={ <Users />} />
      </Routes>
    </>
  );
}
export default App
