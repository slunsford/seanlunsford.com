const root = document.documentElement;
const button = document.querySelector(".snow-toggle");

function render() {
	button.setAttribute("aria-pressed", String(!root.classList.contains("snow-off")));
}

if (button) {
	render();
	button.addEventListener("click", () => {
		const off = root.classList.toggle("snow-off");
		try {
			localStorage.setItem("snow", off ? "off" : "on");
		} catch {}
		render();
	});
}
