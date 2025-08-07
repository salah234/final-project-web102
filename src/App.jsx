
import {Routes, Route} from 'react-router-dom'
import './App.css'
import Header from './components/Header'
import Home from './components/Home'
import SearchResults from './components/SearchResults'
import PostForm from './components/PostForm'
import Post from './components/Post'

function App() {

  

  return (
    <>
      <div className='app-container'>
        <Header></Header>
        <Routes>
          <Route path='/' element={<Home></Home>}/>
          <Route path='/search' element={<SearchResults></SearchResults>}/>
          <Route path='/post-form' element={<PostForm></PostForm>}/>
          <Route path='/edit/:postID' element={<PostForm></PostForm>}/>
          <Route path='/posts/:postID' element={<Post></Post>}/>

        </Routes>

      </div>

     
    </>
  )
}

export default App
