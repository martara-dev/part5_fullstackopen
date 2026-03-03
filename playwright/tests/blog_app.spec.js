const { test, expect, beforeEach, describe } = require('@playwright/test')
const { createUser, loginWith, createBlog, viewBlogDetails } = require('./helper')

describe('Blog app', () => {
  beforeEach(async ({ page, request }) => {
    await request.post('http://localhost:3001/api/testing/reset')

    await createUser(request, 'Test User', 'test', '1234')
    await createUser(request, 'User Two', 'user2', '1111')

    await page.goto('http://localhost:5173')
  })

  test('Login form is shown', async ({ page }) => {
    await expect(page.getByTestId('username')).toBeVisible()
    await expect(page.getByTestId('password')).toBeVisible()
    await expect(page.getByText('login')).toBeVisible()
  })

  describe('Login', () => {
    test('succeeds with correct credentials', async ({ page }) => {
      await loginWith(page, 'test', '1234')
      await expect(page.getByText('Test User logged in')).toBeVisible()
    })

    test('fails with wrong credentials', async ({ page }) => {
      await loginWith(page, 'test', '5678')
      await expect(page.getByText('wrong username or password')).toBeVisible()
    })
  })

  describe('When logged in', () => {
    beforeEach(async ({ page }) => {
      await loginWith(page, 'test', '1234')
    })

    test('a new blog can be created', async ({ page }) => {
      await createBlog(page, 'Plants and more', 'test', 'www.plantsmore.net')
      await expect(page.getByText('Plants and more')).toBeVisible()
    })

    describe('When three blogs are created', () => {
      beforeEach(async ({ page }) => {
        await createBlog(page, 'Plants and more', 'Tania', 'www.plantsmore.net')
        await createBlog(page, 'Cooking with friends', 'Elena', 'www.cookingwfriends.com')
        await createBlog(page, 'Arts and crafts', 'Pilar', 'www.arts_crafts.net')
      })

      test('a new blog can be updated', async ({ page }) => {
        await viewBlogDetails(page, 'Plants and more')
        await page.getByRole('button', { name: 'like' }).click()
        await expect(page.getByText('blog Plants and more by Tania updated')).toBeVisible()
        await expect(page.getByText('likes 1')).toBeVisible()
      })

      test('a new blog can be removed', async ({ page }) => {
        await viewBlogDetails(page, 'Plants and more')
        page.on('dialog', dialog => dialog.accept())
        await page.getByRole('button', { name: 'remove' }).click()
        await expect(page.getByText('blog deleted')).toBeVisible()
        await expect(page.getByText('Plants and more')).not.toBeVisible()
      })

      describe('When another user is logged in', () => {
        beforeEach(async ({ page }) => {
          await page.getByRole('button', { name: 'log out' }).click()
          await loginWith(page, 'user2', '1111')
        })

        test('cannot delete a blog', async ({ page }) => {
          await viewBlogDetails(page, 'Cooking with friends')
          await expect(page.getByRole('button', { name: 'remove' })).not.toBeVisible()
        })
      })

      test('blogs are sorted by likes', async ({ page }) => {
        await viewBlogDetails(page, 'Cooking with friends')
        await page.getByRole('button', { name: 'like' }).click()
        await page.getByRole('button', { name: 'like' }).click()
        await page.getByRole('button', { name: 'hide' }).click()
        await viewBlogDetails(page, 'Arts and crafts')
        await page.getByRole('button', { name: 'like' }).click()
        const blogs = await page.getByTestId('blogs').all()
        await expect(blogs[0].getByText('Cooking with friends')).toBeVisible()
        await expect(blogs[1].getByText('Arts and crafts')).toBeVisible()
        await expect(blogs[2].getByText('Plants and more')).toBeVisible()
      })
    })
  })
})