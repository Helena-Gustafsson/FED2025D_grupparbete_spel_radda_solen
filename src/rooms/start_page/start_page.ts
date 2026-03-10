import "./start_page.css"

import { clearGameState, savePlayerName } from "../../shared/storage"
import {
	container as highScoreContainer,
	initHighScoreRoom,
} from "../highscore/highscore"
import {
	container as aboutUsContainer,
	initAboutUsPage,
} from "../../about_us"

// ==== START PAGE ELEMENTS ====

const startPageContainer = document.getElementById("start-page")

export function initStartPageRoom() {
	startPageContainer
		?.querySelector(".start-page-login-button")
		?.addEventListener("click", markStartPageCompleted)

	startPageContainer
		?.querySelector(".start-page-high-score")
		?.addEventListener("click", () => {
			startPageContainer?.classList.add("hidden")
			highScoreContainer?.classList.remove("hidden")
			initHighScoreRoom()
		})

	startPageContainer
		?.querySelector(".start-page-about-us")
		?.addEventListener("click", () => {
			startPageContainer?.classList.add("hidden")
			aboutUsContainer?.classList.remove("hidden")
			initAboutUsPage()
		})
}

function markStartPageCompleted() {
	dispatchEvent(new Event("START_PAGE_COMPLETED"))
	startPageContainer?.classList.add("hidden")
}

// ===== LOGIN PAGE ELEMENTS =====

const loginContainer = document.getElementById("login")

// const overlay = document.getElementById("login-overlay") as HTMLElement
const form = document.getElementById("login-form") as HTMLFormElement
const nameInput = document.getElementById("player-name") as HTMLInputElement
const nameError = document.getElementById("name-error") as HTMLElement

export function initLoginPage() {
	nameInput.focus()

	form.addEventListener("submit", submitName)
}

function submitName(event: SubmitEvent) {
	event.preventDefault()
	const name = nameInput.value.trim()

	if (!name) {
		nameInput.classList.add("error")
		nameError.textContent = "⚠ Du måste ange ett namn."
		nameInput.addEventListener("input", handleInput, { once: true })
		return
	}

	clearGameState()
	savePlayerName(name)
	markLoginPageCompleted()
}

function handleInput() {
	nameInput.classList.remove("error")
	nameError.textContent = ""
}

function markLoginPageCompleted() {
	dispatchEvent(new Event("LOGIN_PAGE_COMPLETED"))
	loginContainer?.classList.add("hidden")
}
