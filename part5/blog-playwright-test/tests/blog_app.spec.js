const { test, expect } = require("@playwright/test")
const { beforeEach, describe } = test
const { loginWith, createBlog, likeBlog, expandBlogDetail } = require("./helpers")

const TESTING_USER = {
			username: "mlukkai",
			name: "mlukkai salainen",
			password: "salainen"
		}
		
describe("Blog app", () => {
	beforeEach(async ({ page, request }) => {
		await request.post("/api/testing/reset")
		await request.post("/api/users", { data: TESTING_USER })
		await page.goto("/")
	})

	test("login form is shown", async ({ page }) => {
		await expect(page.getByText("login to application")).toBeVisible()
		await expect(page.getByLabel("username")).toBeVisible()
		await expect(page.getByLabel("password")).toBeVisible()
		await expect(page.getByRole("button", { name: "login" })).toBeVisible()
	})

	describe("login", () => {
		test("succeeds with correct credentials", async ({ page }) => {
			await loginWith(page, TESTING_USER.username, TESTING_USER.password)
			await expect(page.getByText(`${TESTING_USER.username} logged in`)).toBeVisible()
		})

		test("fails with wrong credentials", async ({ page }) => {
			await loginWith(page, "wrong username", "wrong password")
			await expect(page.getByText("wrong username or password")).toBeVisible()
		})
	})
	
	describe("when logged in", () => {
		const TESTING_BLOG = {
			title: "testing blog",
			author: "creator itself",
			url: "http://bailan-jer.com",
		}

		beforeEach(async ({ page }) => {
			await loginWith(page, TESTING_USER.username, TESTING_USER.password)
			await expect(page.getByText(`${TESTING_USER.username} logged in`)).toBeVisible()
		})

		test("a new blog can be created", async ({ page }) => {
			await createBlog(page, TESTING_BLOG.title, TESTING_BLOG.author, TESTING_BLOG.url)
			await expect(page.getByText(`${TESTING_BLOG.title} ${TESTING_BLOG.author}`)).toBeVisible()
		})

		describe("when a blog exists", () => {
			beforeEach(async ({ page }) => {
				await createBlog(page, TESTING_BLOG.title, TESTING_BLOG.author, TESTING_BLOG.url)
				await expect(page.getByText(`${TESTING_BLOG.title} ${TESTING_BLOG.author}`)).toBeVisible()
			})

			test("the blog can be liked", async ({ page }) => {	
				await likeBlog(page, TESTING_BLOG.title)
			})

			test("the author of the blog can delete it", async ({ page }) => {
				const blogDiv = page.getByText(TESTING_BLOG.title)
				const deleteButton = blogDiv.getByRole("button", { name: "delete" })

				await expandBlogDetail(blogDiv)
				page.once("dialog", async (dialog) => {
					console.log(dialog.message())
					await dialog.accept()
				})
				await deleteButton.click()
				await expect(page.getByText(`${TESTING_BLOG.title} ${TESTING_BLOG.author}`, { exact: true })).toHaveCount(0)
			})
		})
	})
})

