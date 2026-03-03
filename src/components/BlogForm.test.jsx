import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import BlogForm from './BlogForm'

describe('BlogForm tests', () => {
  let container
  const createBlog = vi.fn()

  beforeEach(() => {
    container = render(<BlogForm addBlog={createBlog} />).container
  })

  test('creates new blog', async () => {
    const user = userEvent.setup()
    const inputTitle = container.querySelector('input[name="Title"]')
    await user.type(inputTitle, 'blog')
    const inputAuthor = container.querySelector('input[name="Author"]')
    await user.type(inputAuthor, 'elena casas')
    const inputUrl = container.querySelector('input[name="Url"]')
    await user.type(inputUrl, 'www.miblog.es')
    const sendButton = screen.getByText('create')
    await user.click(sendButton)

    expect(createBlog.mock.calls).toHaveLength(1)
    expect(createBlog.mock.calls[0][0].title).toBe('blog')
    expect(createBlog.mock.calls[0][0].author).toBe('elena casas')
    expect(createBlog.mock.calls[0][0].url).toBe('www.miblog.es')
  })

})