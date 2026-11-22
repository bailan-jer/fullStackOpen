const { expect } = require("@playwright/test")

const loginWith = async (page, username, password) => {
	const usernameField = page.getByLabel("username")
	const passwordField = page.getByLabel("password")
	const loginButton = page.getByRole("button", { name: "login" })

	await usernameField.fill(username)
	await passwordField.fill(password)
	await loginButton.click()
}

const createBlog = async (page, title, author, url) => {
	const expandCreateNoteButton = page.getByRole("button", { name: "create new blog" })
	const titleField = page.getByLabel("title")
	const authorField = page.getByLabel("author")
	const urlField = page.getByLabel("url")
	const createButton = page.getByRole("button", { name: "create" })

	await expandCreateNoteButton.click()
	await titleField.fill(title)
	await authorField.fill(author)
	await urlField.fill(url)
	await createButton.click()
}

const expandBlogDetail = async (blogDiv) =>  {
	const expandBlogDetailButton = blogDiv.getByRole("button", { name: "show" })
	await expandBlogDetailButton.click()
}

const likeBlog = async (page, title) => {
	const blogDiv = page.getByText(title)
	const likeButton = page.getByRole("button", { name: "like" })
	const likeLocator = page.getByTestId("no-likes")

	await expandBlogDetail(blogDiv)
	const originalLike = await likeLocator.innerText()
	await likeButton.click()
	await expect(likeLocator).toHaveText(`${Number(originalLike) + 1}`)
}

module.exports = { loginWith, createBlog, likeBlog, expandBlogDetail }
