import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Blog from './Blog'

describe('Blog tests', () => {
  let container
  const updateLikes = vi.fn()

  beforeEach(() => {
    const user = { id: '334123', username: 'elena' }
    const blog = {
      id: '12343523',
      title: 'blog',
      author: 'elena casas',
      url: 'www.miblog.es',
      user: user
    }

    container = render(<Blog blog={blog} user={user} updateBlog={updateLikes} />).container
  })

  test('shows blog title and author', () => {
    const divName = container.querySelector('#blogName')
    expect(divName).toHaveTextContent(
      'blog elena casas'
    )
    const divData = container.querySelector('#blogData')
    expect(divData).toHaveStyle('display: none')
  })

  test('shows data when clics show button', async () => {
    const user = userEvent.setup()
    const button = screen.getByText('view')
    await user.click(button)
    const div = container.querySelector('#blogData')
    expect(div).not.toHaveStyle('display: none')
  })

  test('like the blog 2 times', async () => {
    const user = userEvent.setup()
    const button = screen.getByText('like')
    await user.click(button)
    await user.click(button)
    expect(updateLikes.mock.calls).toHaveLength(2)
  })
})