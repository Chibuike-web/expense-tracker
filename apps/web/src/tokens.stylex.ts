import * as stylex from "@stylexjs/stylex";

// Breakpoints are literal keys in stylex.create (imported defineConsts keys
// break the dev server): lg 1020px, md 920px, sm 720px, xs 560px (max-width).

const fontFamily =
	'"Inter Variable", Inter, "Segoe UI", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, sans-serif';
const baseFontSize = "14px";
const defaultTracking = "-0.02em";
const sidebarLogo = "light-dark(oklch(60.5% 0.186 257.6), oklch(65% 0.12 257))";
const surface = "light-dark(oklch(100% 0 0), oklch(20.9% 0 0))";

export const color = stylex.defineVars({
	surface,
	surfaceRaised: "light-dark(oklch(100% 0 0), oklch(25.6% 0 0))",
	surfaceSelected: "light-dark(oklch(100% 0 0), oklch(37.1% 0 0))",
	surfaceMuted: "light-dark(oklch(97.3% 0.002 248), oklch(28.1% 0 0))",
	surfaceHover: "light-dark(oklch(98.5% 0.001 286), oklch(23.9% 0 0))",
	surfaceSunken: "light-dark(oklch(98.2% 0.002 248), oklch(23% 0 0))",
	button: "light-dark(oklch(100% 0 0), oklch(32.1% 0 0))",
	buttonHover: "light-dark(oklch(98.5% 0.001 286), oklch(37.1% 0 0))",
	buttonSecondary: "light-dark(oklch(94.4% 0.003 286), oklch(32.1% 0 0))",
	buttonSecondaryHover: "light-dark(oklch(91.5% 0.004 286), oklch(37.1% 0 0))",
	iconChip: "light-dark(oklch(97.3% 0.002 248), oklch(32.1% 0 0))",
	iconChipHover: "light-dark(oklch(94.4% 0.003 286), oklch(37.1% 0 0))",
	sidebar: "light-dark(oklch(100% 0 0), oklch(20.9% 0 0))",
	sidebarMuted: "light-dark(oklch(55.6% 0 0), oklch(71.2% 0 0))",
	sidebarLine: "light-dark(oklch(92.2% 0 0), oklch(28.5% 0 0))",
	sidebarHover: "light-dark(oklch(97.3% 0.002 248), oklch(25.6% 0 0))",
	sidebarActive: "light-dark(oklch(94.8% 0.003 248), oklch(28.1% 0 0))",
	sidebarLogo,

	ink: "light-dark(oklch(20.5% 0 0), oklch(94.6% 0 0))",
	inkSoft: "light-dark(oklch(48.4% 0.012 262), oklch(71.2% 0 0))",
	inkFaint: "light-dark(oklch(65.1% 0.011 253), oklch(65% 0 0))",

	line: "light-dark(oklch(94.4% 0.003 286), oklch(28.5% 0 0))",
	lineSoft: "light-dark(oklch(96.2% 0.003 286), oklch(26% 0 0))",
	lineStrong: "light-dark(oklch(89.8% 0.004 271), oklch(34.8% 0 0))",
	lineInput: "light-dark(oklch(92.2% 0 0), oklch(41% 0 0))",
	lineInputHover: "light-dark(oklch(89.8% 0.004 271), oklch(50% 0 0))",

	accent: "light-dark(oklch(57.39% 0.2343 260.56), oklch(57% 0.16 259))",
	accentText: "light-dark(oklch(57.39% 0.2343 260.56), oklch(74% 0.1 257))",
	accentTextHover: "light-dark(oklch(50% 0.207 260.8), oklch(81% 0.075 256))",
	accentHover: "light-dark(oklch(50% 0.207 260.8), oklch(51% 0.15 259))",
	accentLight: "oklch(68.8% 0.166 256.2)",
	accentSoft: "light-dark(oklch(96.6% 0.016 263), oklch(27.5% 0.045 262))",
	accentBorder: "light-dark(oklch(82.9% 0.085 261), oklch(45% 0.08 259))",
	accentRing: "light-dark(oklch(57.39% 0.2343 260.56 / 14%), oklch(70% 0.115 258 / 28%))",
	accentInk: "light-dark(oklch(51.6% 0.197 259.5), oklch(77% 0.09 256))",
	onAccent: "oklch(100% 0 0)",
	focusOutline: "light-dark(oklch(57.39% 0.2343 260.56 / 55%), oklch(70% 0.115 258 / 70%))",
	overlay: "light-dark(oklch(17.8% 0.006 271 / 24%), oklch(0% 0 0 / 60%))",

	positive: "light-dark(oklch(55.9% 0.131 156), oklch(73% 0.15 157))",
	positiveSoft: "light-dark(oklch(96.5% 0.02 165), oklch(28% 0.05 157))",
	positiveBorder: "light-dark(oklch(87.6% 0.06 163), oklch(42% 0.08 157))",
	warning: "light-dark(oklch(55.5% 0.122 64.4), oklch(75% 0.14 76))",
	warningSoft: "light-dark(oklch(97.6% 0.023 82), oklch(28% 0.045 78))",
	warningBorder: "light-dark(oklch(89.2% 0.071 84), oklch(41% 0.07 78))",
	negative: "light-dark(oklch(55.2% 0.174 26.6), oklch(70% 0.16 24))",
	negativeFill: "oklch(55.2% 0.174 26.6)",
	negativeFillHover: "color-mix(in oklch, oklch(55.2% 0.174 26.6), black 12%)",
	negativeSoft: "light-dark(oklch(96.8% 0.014 23), oklch(27% 0.055 22))",
	negativeBorder: "light-dark(oklch(86.7% 0.05 23), oklch(41% 0.09 24))",

	tagBlue: "light-dark(oklch(56.86% 0.2023 259.7), oklch(73% 0.14 257))",
	tagBlueSoft: "light-dark(oklch(97.5% 0.012 260), oklch(27.5% 0.07 262))",
	tagBlueBorder: "light-dark(oklch(86.5% 0.061 256), oklch(45% 0.12 259))",
	tagPurple: "light-dark(oklch(54.8% 0.206 293), oklch(73% 0.14 295))",
	tagPurpleSoft: "light-dark(oklch(97.1% 0.016 301), oklch(27.5% 0.07 291))",
	tagPurpleBorder: "light-dark(oklch(86.3% 0.071 300), oklch(43% 0.12 291))",
	tagAmber: "light-dark(oklch(57.8% 0.121 68.1), oklch(75% 0.13 75))",
	tagAmberSoft: "light-dark(oklch(98.1% 0.018 81), oklch(28% 0.045 78))",
	tagAmberBorder: "light-dark(oklch(88.6% 0.067 81.7), oklch(41% 0.07 78))",
	tagGreen: "light-dark(oklch(53.29% 0.1101 163.1), oklch(73% 0.13 163))",
	tagGreenSoft: "light-dark(oklch(97.6% 0.012 165), oklch(28% 0.045 165))",
	tagGreenBorder: "light-dark(oklch(87.6% 0.053 166), oklch(42% 0.075 165))",
	tagPink: "light-dark(oklch(58% 0.18 349), oklch(73% 0.14 350))",
	tagPinkSoft: "light-dark(oklch(97.5% 0.015 346), oklch(28% 0.06 350))",
	tagPinkBorder: "light-dark(oklch(87.5% 0.062 345), oklch(43% 0.1 350))",
	tagSlate: "light-dark(oklch(50.1% 0.025 259), oklch(71.2% 0 0))",
	tagSlateSoft: "light-dark(oklch(97.6% 0.003 265), oklch(28.1% 0 0))",
	tagSlateBorder: "light-dark(oklch(90.3% 0.008 261), oklch(37.1% 0 0))",
});

export const shadow = stylex.defineVars({
	card: "0 1px 2px light-dark(oklch(17.8% 0.006 271 / 4%), oklch(0% 0 0 / 30%))",
	button: "inset 0 1px 0 oklch(100% 0 0 / 18%), 0 1px 2px light-dark(oklch(57.39% 0.2343 260.56 / 24%), oklch(0% 0 0 / 30%))",
	chip: "0 2px 10px light-dark(oklch(29.3% 0.094 265 / 8%), oklch(0% 0 0 / 40%))",
	tab: "0 1px 2px light-dark(oklch(17.8% 0.006 271 / 8%), oklch(0% 0 0 / 40%))",
	raised:
		"0 1px 2px light-dark(oklch(17.8% 0.006 271 / 5%), oklch(0% 0 0 / 40%)), 0 8px 24px light-dark(oklch(17.8% 0.006 271 / 8%), oklch(0% 0 0 / 40%))",
	menu: "0 12px 28px light-dark(oklch(20.9% 0.017 264 / 14%), oklch(0% 0 0 / 50%))",
	focusRing: "0 0 0 3px light-dark(oklch(57.39% 0.2343 260.56 / 14%), oklch(70% 0.115 258 / 28%))",
	window:
		"0 1px 1px light-dark(oklch(17.8% 0.006 271 / 4%), oklch(0% 0 0 / 30%)), 0 12px 40px light-dark(oklch(17.8% 0.006 271 / 8%), oklch(0% 0 0 / 50%))",
});

export const font = stylex.defineVars({
	family: fontFamily,

	sizeXs: "10px",
	sizeSm: "12px",
	sizeBase: baseFontSize,
	sizeLg: "16px",
	sizeHeading: "18px",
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
	xxxl: "24px",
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
	"--selection": "light-dark(oklch(57.39% 0.2343 260.56 / 16%), oklch(69.3% 0.11 258.8 / 30%))",
	"--scrollbar-thumb": "light-dark(oklch(17.8% 0.006 271 / 20%), oklch(100% 0 0 / 22%))",
	"--focus-outline": "light-dark(oklch(57.39% 0.2343 260.56 / 55%), oklch(69.3% 0.11 258.8 / 70%))",
	"--sidebar-accent": sidebarLogo,
});
