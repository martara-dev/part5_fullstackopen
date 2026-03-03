const createUser = async (request, name, username, password) => {
  await request.post('http://localhost:3001/api/users', {

    data: {
      name: name,
      username: username,
      password: password
    }
  })
}

const loginWith = async (page, username, password)  => {
  await page.getByTestId('username').fill(username)
  await page.getByTestId('password').fill(password)
  await page.getByText('login').click()
}

const createBlog = async (page, title, author, url) => {
  await page.getByText('create new blog').click()
  await page.getByTestId('title').fill(title)
  await page.getByTestId('author').fill(author)
  await page.getByTestId('url').fill(url)
  await page.getByRole('button', { name: 'create' }).click()
  await page.getByText(title).waitFor()
}

const viewBlogDetails = async (page, title) => {
  const blogElement = await page.getByText(title).locator('..')
  await blogElement.getByRole('button', { name: 'view' }).click()
}

export { createUser, loginWith, createBlog, viewBlogDetails }