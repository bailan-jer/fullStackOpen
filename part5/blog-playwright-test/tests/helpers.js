const { expect } = require("@playwright/test")

const loginWith = async (page, username, password) => {
	const usernameField = page.getByLabel("username")
	const passwordField = page.getByLabel("password")
	const loginButton = page.getByRole("button", { name: "login" })

	await usernameField.fill(username)
	await passwordField.fill(password)
	await loginButton.click()
}

module.exports = { loginWith }
