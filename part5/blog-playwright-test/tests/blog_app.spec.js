const { test, expect } = require("@playwright/test")
const { beforeEach, describe } = test
const { loginWith } = require("./helpers")

const INITIAL_USER = {
			username: "mlukkai",
			name: "mlukkai salainen",
			password: "salainen"
		}
		
describe("Blog app", () => {
	beforeEach(async ({ page, request }) => {
		await request.post("/api/testing/reset")
		await request.post("/api/users", { data: INITIAL_USER })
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
			await loginWith(page, INITIAL_USER.username, INITIAL_USER.password)
			await expect(page.getByText(`${INITIAL_USER.username} logged in`)).toBeVisible()
		})

		test("fails with wrong credentials", async ({ page }) => {
			await loginWith(page, "wrong username", "wrong password")
			await expect(page.getByText("wrong username or password")).toBeVisible()
		})
	})
	
	describe("when logged in", () => {
		beforeEach(async ({ page }) => {
			await loginWith(page, INITIAL_USER.username, INITIAL_USER.password)
			await expect(page.getByText(`${INITIAL_USER.username} logged in`)).toBeVisible()
		})

		test("a new blog can be created", async ({ page }) => {
			const TESTING_BLOG = {
				title: "testing blog",
				author: "creator itself",
				url: "http://bailan-jer.com",
			}

			const expandCreateBlogSectionButton = page.getByRole("button", { name: "create new blog" })
			const titleField = page.getByLabel("title")
			const authorField = page.getByLabel("author")
			const urlField = page.getByLabel("url")
			const createButton = page.getByRole("button", { name: "create" })

			await expandCreateBlogSectionButton.click()
			await titleField.fill(TESTING_BLOG.title)
			await authorField.fill(TESTING_BLOG.author)
			await urlField.fill(TESTING_BLOG.url)
			await createButton.click()

			await expect(page.getByText(`${TESTING_BLOG.title} ${TESTING_BLOG.author}`)).toBeVisible()
		})
	})
})

