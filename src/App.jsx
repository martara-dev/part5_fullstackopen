import { useState, useEffect } from 'react'
import Blog from './components/Blog'
import BlogForm from './components/BlogForm'
import Togglable from './components/Togglable'
import blogService from './services/blogs'
import loginService from './services/login'

const App = () => {
  const [blogs, setBlogs] = useState([])
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [user, setUser] = useState(null)
  const [notification, setNotification] = useState({ message:'', type:'' })

  useEffect(() => {
    blogService.getAll().then(blogs =>
      setBlogs(blogs)
    )
  }, [])

  useEffect(() => {
    const token = window.localStorage.getItem('BlogAppUserToken')
    if (token) {
      const user = JSON.parse(token)
      setUser(user)
      blogService.setToken(user.token)
    }
  }, [])

  const handleLogin = async (event) => {
    event.preventDefault()
    loginService
      .login({ username, password })
      .then(user => {
        window.localStorage.setItem('BlogAppUserToken', JSON.stringify(user))
        setUser(user)
        setUsername('')
        setPassword('')
        blogService.setToken(user.token)
      }).catch(() => {
        setNotification({ message:'wrong username or password', type:'error' })
        setTimeout(() => {
          setNotification({ message:'', type:'' })
        }, 5000)
      })
  }

  const createBlog = (blogObject) => {
    blogService
      .create(blogObject)
      .then(blogSaved => {
        setBlogs(blogs.concat(blogSaved))
        setNotification({ message:`a new blog ${blogSaved.title} by ${blogSaved.author} added`, type:'correct' })
        setTimeout(() => {
          setNotification({ message:'', type:'' })
        }, 5000)
      }).catch (() => {
        setNotification({ message:'blog not added', type:'error' })
        setTimeout(() => {
          setNotification({ message:'', type:'' })
        }, 5000)
      })
  }

  const updateBlog = (id, blogObject) => {
    blogService
      .update(id, blogObject)
      .then(blogUpdated => {
        setBlogs(blogs.map(blog => blog.id !== id ? blog : blogUpdated))
        setNotification({ message:`blog ${blogUpdated.title} by ${blogUpdated.author} updated`, type:'correct' })
        setTimeout(() => {
          setNotification({ message:'', type:'' })
        }, 5000)
      }).catch (() => {
        setNotification({ message:'blog not updated', type:'error' })
        setTimeout(() => {
          setNotification({ message:'', type:'' })
        }, 5000)
      })
  }

  const deleteBlog = (id) => {
    blogService
      .remove(id)
      .then(() => {
        setBlogs(blogs.filter(n => n.id !== id))
        setNotification({ message:'blog deleted', type:'correct' })
        setTimeout(() => {
          setNotification({ message:'', type:'' })
        }, 5000)
      }).catch (() => {
        setNotification({ message:'blog not deleted', type:'error' })
        setTimeout(() => {
          setNotification({ message:'', type:'' })
        }, 5000)
      })
  }

  const logout = () => {
    window.localStorage.removeItem('BlogAppUserToken')
    setUser(null)
  }

  const login = () => {
    return (
      <form onSubmit={handleLogin}>
        <div>
            username
          <input type='text' data-testid='username' value={username} name='Username' onChange={({ target }) => setUsername(target.value)}/>
        </div>
        <div>
            password
          <input type='password' data-testid='password' value={password} name='Password' onChange={({ target }) => setPassword(target.value)}/>
        </div>
        <button type="submit">login</button>
      </form>
    )
  }

  const blogForm = () => {
    return (
      <Togglable buttonLabel='create new blog'>
        <h3>create new</h3>
        <BlogForm addBlog={createBlog} />
      </Togglable>
    )
  }

  const notifications = () => {
    return (
      <div className={notification.type}>
        <p>{notification.message}</p>
      </div>
    )
  }

  return (
    <div>
      {notifications()}
      {user === null
        ? <div>
          <h2>log in to application</h2>
          {login()}
        </div>
        : <div>
          <h2>blogs</h2>
          <div>
            <p>{user.name} logged in <button onClick={logout}>log out</button></p>
          </div>
          <div>
            {blogForm()}
          </div>
          <div>
            {blogs.sort((a,b) => b.likes - a.likes).map(blog =>
              <Blog key={blog.id} blog={blog} user={user} updateBlog={updateBlog} deleteBlog={deleteBlog} />
            )}
          </div>
        </div>
      }
    </div>
  )
}

export default App