export const container = document.getElementById("about-us") as HTMLElement

function initDom() {
	const backButton = container.querySelector(".about-us-back-button")
	backButton?.addEventListener("click", () => {
		container.classList.add("hidden")
		const startPage = document.getElementById("start-page")
		startPage?.classList.remove("hidden")
	})
}

export function initAboutUsPage() {
	initDom()
}
