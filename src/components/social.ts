import type { SocialLink } from "../site.config.ts";

const ICONS: Record<SocialLink["id"], string> = {
	github: `
		<svg class="social-icon-svg github-icon" viewBox="0 0 24 24" width="23" height="23" fill="currentColor" aria-hidden="true">
			<path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
		</svg>
	`,
	bluesky: `
		<svg class="social-icon-svg bluesky-icon" viewBox="0 0 568 501" width="24" height="21" fill="currentColor" aria-hidden="true">
			<path d="M123.121 33.664C188.241 82.552 258.281 181.68 284 234.873c25.719-53.192 95.759-152.32 160.879-201.21C491.866-1.611 568-28.906 568 57.947c0 17.346-9.945 145.713-15.778 166.555-27.585 98.544-128.583 123.693-218.423 108.312 104.646 17.892 131.066 94.673 73.661 153.375-108.972 111.458-123.46-32.964-123.46-32.964s-14.488 144.422-123.46 32.964c-57.405-58.702-30.985-135.483 73.661-153.375-89.84 15.381-190.838-9.768-218.423-108.312C9.945 203.66 0 75.293 0 57.947 0-28.906 76.134-1.612 123.121 33.664Z" />
		</svg>
	`,
	x: `
		<svg class="social-icon-svg x-icon" viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
			<path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
		</svg>
	`,
	email: `
		<svg class="social-icon-svg email-icon" viewBox="0 0 24 24" width="23" height="23" fill="currentColor" aria-hidden="true">
			<path class="email-flap" d="M2.5 6 C2.5 4.9 3.4 4 4.5 4 H19.5 C20.6 4 21.5 4.9 21.5 6 V7.2 L12.5 13.1 C12.2 13.3 11.8 13.3 11.5 13.1 L2.5 7.2 V6 Z" />
			<path d="M2.5 9.2 V18 C2.5 19.1 3.4 20 4.5 20 H19.5 C20.6 20 21.5 19.1 21.5 18 V9.2 L13.4 14.5 C12.55 15.1 11.45 15.1 10.6 14.5 L2.5 9.2 Z" />
		</svg>
	`,
	coffee: `
		<svg class="social-icon-svg coffee-icon" viewBox="0 0 24 24" width="23" height="23" fill="currentColor" aria-hidden="true">
			<path d="M3.5 7.5C3.5 6.67 4.17 6 5 6H19C19.83 6 20.5 6.67 20.5 7.5V12.5C20.5 16.64 16.86 20 12.5 20H11.5C7.14 20 3.5 16.64 3.5 12.5V7.5Z" />
			<rect x="2" y="20.5" width="20" height="2" rx="1" />
			<path class="coffee-steam steam-1" d="M8 1.5C7.5 2.4 8.5 3.3 8 4.2" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" fill="none" />
			<path class="coffee-steam steam-2" d="M12 1C11.5 2 12.5 3 12 4" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" fill="none" />
			<path class="coffee-steam steam-3" d="M16 1.5C15.5 2.4 16.5 3.3 16 4.2" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" fill="none" />
		</svg>
	`,
};

export function renderSocialLinks(container: HTMLElement, links: SocialLink[]): void {
	const html = links
		.map((link) => {
			const icon = ICONS[link.id] || "";
			const isEmail = link.url.startsWith("mailto:");
			const target = isEmail ? "" : 'target="_blank" rel="noopener noreferrer"';
			const tooltip = link.tooltip || link.label;
			const extraClass = link.id === "coffee" ? "coffee-link" : "";
			return `
				<a href="${link.url}" class="social-icon-link ${extraClass}" ${target} draggable="false" aria-label="${link.label}" data-tooltip="${tooltip}">
					${icon}
				</a>
			`;
		})
		.join("");

	container.innerHTML = html;
}
