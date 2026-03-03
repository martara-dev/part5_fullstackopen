import { useState } from 'react'

const Blog = ({ blog, user, updateBlog, deleteBlog }) => {

  const [visible, setVisible] = useState(false)

  const hideWhenVisible = { display: visible ? 'none' : '' }
  const showWhenVisible = { display: visible ? '' : 'none' }

  const toggleVisibility = () => {
    setVisible(!visible)
  }

  const sameUser = blog.user.username === user.username ? showWhenVisible : hideWhenVisible

  const updateLikes = () => {
    const blogObject = {
      title: blog.title,
      author: blog.author,
      url: blog.url,
      likes: blog.likes +1,
      user: blog.user.id
    }
    updateBlog(blog.id, blogObject)
  }

  const removeBlog = () => {
    window.confirm(`Remove blog ${blog.title} by ${blog.author}?`)
    deleteBlog(blog.id)
  }

  const blogStyle = {
    paddingTop: 10,
    paddingLeft: 2,
    border: 'solid',
    borderWidth: 1,
    marginBottom: 5
  }

  return (
    <div style={blogStyle}>
      <div id="blogName" data-testid='blogs'>
        {blog.title} {blog.author}
        <button style={hideWhenVisible} onClick={toggleVisibility}>view</button>
        <button style={showWhenVisible} onClick={toggleVisibility}>hide</button>
      </div>
      <div id="blogData" style={showWhenVisible}>
        <p>{blog.url}</p>
        <p>likes {blog.likes} <button onClick={updateLikes}>like</button></p>
        <p>{blog.user.name}</p>
        <button style={sameUser} onClick={removeBlog}>remove</button>
      </div>
    </div>
  )
}

export default Blog