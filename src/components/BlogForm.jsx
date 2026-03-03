import { useState } from 'react'

const BlogForm = ({ addBlog }) => {

  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [url, setUrl] = useState('')

  const createBlog = () => {
    const blogObject = {
      title: title,
      author: author,
      url: url
    }
    addBlog(blogObject)
    setTitle('')
    setAuthor('')
    setUrl('')
  }

  return (
    <form onSubmit={createBlog}>
      <div>
            title:<input type='text' data-testid='title' value={title} name='Title' onChange={({ target }) => setTitle(target.value)} />
      </div>
      <div>
            author:<input type='text' data-testid='author' value={author} name='Author' onChange={({ target }) => setAuthor(target.value)} />
      </div>
      <div>
            url:<input type='text' data-testid='url' value={url} name='Url' onChange={({ target }) => setUrl(target.value)} />
      </div>
      <button type='submit'>create</button>
    </form>
  )
}

export default BlogForm