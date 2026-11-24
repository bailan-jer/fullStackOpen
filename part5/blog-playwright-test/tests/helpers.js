const { expect } = require("@playwright/test")

const initialBlogs = [
    {
        title: "React patterns",
        author: "Michael Chan",
        url: "https://reactpatterns.com/",
    },
    {
        title: "Go To Statement Considered Harmful",
        author: "Edsger W. Dijkstra",
        url: "http://www.u.arizona.edu/~rubinson/copyright_violations/Go_To_Considered_Harmful.html",
    },
    {
        title: "Canonical string reduction",
        author: "Edsger W. Dijkstra",
        url: "http://www.cs.utexas.edu/~EWD/transcriptions/EWD08xx/EWD808.html",
    },
    {
        title: "First class tests",
        author: "Robert C. Martin",
        url: "http://blog.cleancoder.com/uncle-bob/2017/05/05/TestDefinitions.htmll",
    },
    {
        title: "TDD harms architecture",
        author: "Robert C. Martin",
        url: "http://blog.cleancoder.com/uncle-bob/2017/03/03/TDD-Harms-Architecture.html",
    },
    {
        title: "Type wars",
        author: "Robert C. Martin",
        url: "http://blog.cleancoder.com/uncle-bob/2016/05/01/TypeWars.html",
    },
]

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
    await expect(page.getByText(`${title} ${author}`)).toBeVisible()
}

const expandBlogDetail = async (blogDiv) =>  {
    if (await blogDiv.getByRole("button", { name: "hide" }).isVisible()) {
        return
    }
	const expandBlogDetailButton = blogDiv.getByRole("button", { name: "show" })
	await expandBlogDetailButton.click()
}

const createUser = async (request, user) => {
	await request.post("/api/users", { data: user })
}

const likeBlog = async (page, title) => {
	const blogDiv = page.getByText(title)
	const likeButton = blogDiv.getByRole("button", { name: "like" })
	const likeLocator = blogDiv.getByTestId("no-likes")

	await expandBlogDetail(blogDiv)
	const originalLike = await likeLocator.innerText()
	await likeButton.click()
	await expect(likeLocator).toHaveText(`${Number(originalLike) + 1}`)
}

module.exports = { loginWith, createBlog, likeBlog, expandBlogDetail, initialBlogs, createUser }
