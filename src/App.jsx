import './App.css'
import Home from './pages/Home'
import About from './pages/About'
import Login from './pages/Login'
import Users from './pages/Users'
import NotFound from './pages/NotFound'
import {Routes, Route} from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import UserDetails from './pages/userDetails'
import NavBar from './components/navBar'
import NotLogged from './pages/NotLogged' 
import Dashboard from './pages/Dashboard'
import DashboardHome from './pages/DashboardHome'
import Profile from './pages/profile'
import Settings from './pages/Settings'
import Post from './pages/postDetails'
import Protected from './pages/protectedLogin'

function App() {
  return (
    <>

    <Header />


      <NavBar />


   
     <Routes>
      <Route path='/home' element={
        <Protected>
          <Home />
        </Protected>
      } />
      <Route path='/' element={<Login />} />
      <Route path='/about' element={<About />} />
      <Route path='/login' element={<Login />} />
      <Route path='/users' element={
        <Protected>
          <Users/>
        </Protected>
      } />
      
      <Route path='/users/:id' element={<UserDetails />}/>
     <Route path='/dashboard' element={<Protected><Dashboard /></Protected>}>
          <Route index element={<DashboardHome />} />
          <Route path='profile' element={<Profile />} />
          <Route path='settings' element={<Settings />} />
          <Route path='post' element={<Post />}/>
      </Route>

      <Route path='/notlogged' element={<NotLogged />} />
      <Route path='/protected' element={<Protected />} />

      <Route path='*' element={<NotFound />}/>
     
    </Routes>






     <Footer />
    </>




  )
}

export default App
