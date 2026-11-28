import * as stylex from "@stylexjs/stylex";

// Breakpoints are literal keys in stylex.create (imported defineConsts keys
// break the dev server): lg 1020px, md 920px, sm 720px, xs 560px (max-width).

const fontFamily =
	'"Inter Variable", Inter, "Segoe UI", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, sans-serif';
const baseFontSize = "14px";
const defaultTracking = "-0.02em";
const sidebarLogo = "#2c7eee";
const surface = "#ffffff";

export const color = stylex.defineVars({
	surface,
	surfaceMuted: "#f5f6f7",
	surfaceHover: "#fafafb",
	surfaceSunken: "#f8f9fa",
	iconChip: "#f5f6f7",
	iconChipHover: "#ececee",
	sidebar: "#ffffff",
	sidebarMuted: "#737373",
	sidebarLine: "#e5e5e5",
	sidebarHover: "#f5f6f7",
	sidebarActive: "#eceef0",
	sidebarLogo,

	ink: "#171717",
	inkSoft: "#5b5f66",
	inkFaint: "#8b9096",

	line: "#ececee",
	lineSoft: "#f2f2f4",
	lineStrong: "#dcdde0",
	lineInput: "#e5e5e5",

	accent: "#0b6bff",
	accentHover: "#0757d6",
	accentLight: "#4f9bff",
	accentSoft: "#eef4ff",
	accentBorder: "#a8c8ff",
	accentRing: "rgb(11 107 255 / 14%)",
	accentInk: "#0b5fd6",
	onAccent: "#ffffff",
	focusOutline: "rgb(11 107 255 / 55%)",
	overlay: "rgb(16 17 20 / 24%)",

	bannerFrom: "#c9dcff",
	bannerVia: "#eaf1ff",
	bannerTo: "#bcd4ff",
	heroFrom: "#a7d4ff",
	heroTo: "#cce6ff",
	heroInkSoft: "#5f768b",
	glass: "rgb(255 255 255 / 78%)",
	glassBorder: "rgb(255 255 255 / 90%)",

	positive: "#118a52",
	positiveSoft: "#e8f8f0",
	positiveBorder: "#b3e3cb",
	warning: "#a3610a",
	warningSoft: "#fff6e6",
	warningBorder: "#f2d8a6",
	negative: "#c33b36",
	negativeHover: "color-mix(in oklch, #c33b36, black 12%)",
	negativeSoft: "#fef1f0",
	negativeBorder: "#f3c7c4",

	tagBlue: "#1f6feb",
	tagBlueSoft: "#f2f7ff",
	tagBlueBorder: "#b9d5fb",
	tagPurple: "#7a4ddb",
	tagPurpleSoft: "#f7f3ff",
	tagPurpleBorder: "#d9c8fa",
	tagAmber: "#a86a12",
	tagAmberSoft: "#fff8ec",
	tagAmberBorder: "#f0d6a8",
	tagGreen: "#12805a",
	tagGreenSoft: "#f0faf5",
	tagGreenBorder: "#b6e2ce",
	tagPink: "#c2418b",
	tagPinkSoft: "#fff3f9",
	tagPinkBorder: "#f5c6df",
	tagSlate: "#5b6472",
	tagSlateSoft: "#f6f7f9",
	tagSlateBorder: "#dcdfe4",
});

export const shadow = stylex.defineVars({
	card: "0 1px 2px rgb(16 17 20 / 4%)",
	button: "inset 0 1px 0 rgb(255 255 255 / 18%), 0 1px 2px rgb(11 107 255 / 24%)",
	chip: "0 2px 10px rgb(20 40 90 / 8%)",
	raised: "0 1px 2px rgb(16 17 20 / 5%), 0 8px 24px rgb(16 17 20 / 8%)",
	menu: "0 12px 28px rgb(20 24 32 / 14%)",
	focusRing: "0 0 0 3px rgb(11 107 255 / 14%)",
	window: "0 1px 1px rgb(16 17 20 / 4%), 0 12px 40px rgb(16 17 20 / 8%)",
});

export const font = stylex.defineVars({
	family: fontFamily,

	sizeXs: "10px",
	sizeSm: "12px",
	sizeBase: baseFontSize,
	sizeLg: "16px",
	sizeXl: "20px",
	sizeDisplay: "28px",
	sizeDisplayLg: "36px",
	sizeDisplayXl: "40px",

	weightRegular: "400",
	weightMedium: "500",
	weightSemibold: "600",
	weightBold: "700",

	leadingNone: "1",
	leadingTight: "1.2",
	leadingNormal: "1.5",

	lineXs: "12px",
	lineSm: "16px",
	lineMd: "18px",
	lineLg: "20px",

	trackingTight: "-0.01em",
	trackingTighter: defaultTracking,
	trackingWide: "0.05em",
});

export const space = stylex.defineVars({
	xxxs: "2px",
	xxs: "4px",
	xs: "8px",
	sm: "12px",
	md: "16px",
	lg: "20px",
	xl: "24px",
	xxl: "32px",
	xxxl: "48px",
	insetXs: "4px",
	insetSm: "10px",
	insetMd: "14px",
});

export const radius = stylex.defineVars({
	sm: "6px",
	md: "8px",
	lg: "12px",
	xl: "16px",
	xxl: "20px",
	xxxl: "32px",
	full: "999px",
});

export const size = stylex.defineVars({
	iconSm: "16px",
	controlXs: "24px",
	controlSm: "28px",
	controlMd: "32px",
	controlLg: "36px",
	controlXl: "40px",
	controlXxl: "44px",
	sidebar: "268px",
	sidebarCollapsed: "48px",
	menuMin: "252px",
	rangeDialogWidth: "570px",
	categoryPopoverWidth: "300px",
	expenseDialogWidth: "800px",
	categoryMenuWidth: "160px",
	monthMenuWidth: "165px",
	yearMenuWidth: "123px",
	profileMenuWidth: "272px",
	searchDialogWidth: "508px",
});

export const motion = stylex.defineVars({
	fast: "140ms ease",
	slow: "220ms ease",
	press: "150ms cubic-bezier(0.25, 0.46, 0.45, 0.94)",
	reveal: "200ms cubic-bezier(0.23, 1, 0.32, 1)",
	drawerDuration: "400ms",
	drawerEase: "cubic-bezier(0.32, 0.72, 0, 1)",
});

// Popups and tooltips must stay above modals, or they open hidden behind a dialog or drawer.
export const layer = stylex.defineVars({
	bar: "10",
	backdrop: "40",
	modal: "50",
	popup: "60",
	tooltip: "70",
});

// `--` keys keep their literal names, so the global selectors in styles.css can read them.
export const globals = stylex.defineVars({
	"--font-family": fontFamily,
	"--font-size": baseFontSize,
	"--tracking": defaultTracking,
	"--page-background": surface,
	"--selection": "rgb(11 107 255 / 16%)",
	"--scrollbar-thumb": "rgb(16 17 20 / 20%)",
	"--focus-outline": "rgb(11 107 255 / 55%)",
	"--sidebar-accent": sidebarLogo,
});
