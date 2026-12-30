// Shared by the desktop and mobile toggle, so both always show the same state
let dark = $state(false);

export const theme = {
	get dark() {
		return dark;
	},
	/** Reads the mode that the inline script in app.html has already applied */
	sync() {
		dark = document.documentElement.getAttribute('data-mode') === 'dark';
	},
	set(value: boolean) {
		dark = value;
		const mode = value ? 'dark' : 'light';
		document.documentElement.setAttribute('data-mode', mode);
		localStorage.setItem('mode', mode);
	}
};
