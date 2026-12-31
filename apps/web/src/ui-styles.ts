import * as stylex from "@stylexjs/stylex";
import { color, font, motion, radius, shadow, size, space } from "./tokens.stylex";

/**
 * Shared, page-level styles. Pages stay plain HTML elements; they import
 * these style objects so buttons, panels, tags, and tables look identical
 * everywhere instead of being re-declared per route.
 */

export const page = stylex.create({
	root: {
		containerType: "inline-size",
		marginInline: "auto",
		maxWidth: 1200,
		paddingBlockEnd: {
			default: space.xl,
			"@media (max-width: 720px)": `calc(${size.controlXxl} + ${space.xxxl} + env(safe-area-inset-bottom))`,
		},
		paddingBlockStart: { default: space.xl, "@media (max-width: 720px)": space.lg },
		paddingInline: {
			default: `clamp(${space.xl}, 3.5vw, ${space.xxxl})`,
			"@media (max-width: 1020px)": space.xl,
			"@media (max-width: 720px)": space.md,
		},
		width: "100%",
	},
	fill: { display: "flex", flex: 1, flexDirection: "column" },
	withoutBottomNav: {
		paddingBlockEnd: {
			default: space.xl,
			"@media (max-width: 720px)": `calc(${space.xl} + env(safe-area-inset-bottom))`,
		},
	},
});

export const btn = stylex.create({
	base: {
		alignItems: "center",
		borderRadius: radius.full,
		cursor: "pointer",
		display: "inline-flex",
		fontSize: font.sizeBase,
		fontWeight: font.weightMedium,
		gap: space.xxs,
		justifyContent: "center",
		minHeight: size.controlLg,
		paddingInline: space.md,
		transition: `transform ${motion.fast}`,
		whiteSpace: "nowrap",
		":active": { transform: "translateY(0.5px)" },
	},
	primary: {
		backgroundColor: { default: color.accent, ":hover": color.accentHover },
		color: color.onAccent,
	},
	secondary: {
		backgroundColor: { default: color.button, ":hover": color.buttonHover },
		borderColor: color.line,
		borderStyle: "solid",
		borderWidth: 1,
		color: color.ink,
	},
	quiet: {
		backgroundColor: { default: "transparent", ":hover": color.surfaceMuted },
		color: { default: color.inkSoft, ":hover": color.ink },
	},
	link: {
		alignItems: "center",
		color: { default: color.accentText, ":hover": color.accentTextHover },
		display: "inline-flex",
		fontSize: font.sizeBase,
		fontWeight: font.weightMedium,
		gap: space.xxs,
	},
	quietLink: {
		alignItems: "center",
		color: { default: color.inkSoft, ":hover": color.ink },
		display: "inline-flex",
		fontSize: font.sizeBase,
		fontWeight: font.weightMedium,
		gap: space.xxs,
	},
	fullOnMobile: { flex: { default: null, "@media (max-width: 560px)": 1 } },
});

export const panel = stylex.create({
	base: {
		backgroundColor: color.surface,
		borderColor: color.line,
		borderRadius: radius.lg,
		borderStyle: "solid",
		borderWidth: 1,
	},
	flush: { overflow: "hidden" },
	padded: { padding: { default: space.lg, "@media (max-width: 720px)": space.md } },
	heading: {
		alignItems: "flex-start",
		display: "flex",
		gap: space.md,
		justifyContent: "space-between",
	},
	headingInset: {
		paddingBlock: space.md,
		paddingInline: { default: space.lg, "@media (max-width: 720px)": space.md },
	},
	title: {
		color: color.ink,
		fontSize: font.sizeBase,
		fontWeight: font.weightSemibold,
		letterSpacing: font.trackingTight,
	},
	copy: { color: color.inkFaint, fontSize: font.sizeSm, marginTop: space.xxs },
	sectionLabel: {
		color: color.inkFaint,
		fontSize: font.sizeSm,
		fontWeight: font.weightMedium,
		marginBottom: space.sm,
	},
});

export const tag = stylex.create({
	base: {
		alignItems: "center",
		borderRadius: radius.sm,
		borderStyle: "solid",
		borderWidth: 1,
		display: "inline-flex",
		fontSize: font.sizeSm,
		fontWeight: font.weightMedium,
		gap: space.xxs,
		lineHeight: font.leadingNone,
		paddingBlock: 5,
		paddingInline: space.xs,
		whiteSpace: "nowrap",
	},
	pill: { borderRadius: radius.full },
	blue: {
		backgroundColor: color.tagBlueSoft,
		borderColor: color.tagBlueBorder,
		color: color.tagBlue,
	},
	purple: {
		backgroundColor: color.tagPurpleSoft,
		borderColor: color.tagPurpleBorder,
		color: color.tagPurple,
	},
	amber: {
		backgroundColor: color.tagAmberSoft,
		borderColor: color.tagAmberBorder,
		color: color.tagAmber,
	},
	green: {
		backgroundColor: color.tagGreenSoft,
		borderColor: color.tagGreenBorder,
		color: color.tagGreen,
	},
	pink: {
		backgroundColor: color.tagPinkSoft,
		borderColor: color.tagPinkBorder,
		color: color.tagPink,
	},
	slate: {
		backgroundColor: color.tagSlateSoft,
		borderColor: color.tagSlateBorder,
		color: color.tagSlate,
	},
	positive: {
		backgroundColor: color.positiveSoft,
		borderColor: color.positiveBorder,
		color: color.positive,
	},
	warning: {
		backgroundColor: color.warningSoft,
		borderColor: color.warningBorder,
		color: color.warning,
	},
	count: {
		backgroundColor: color.surfaceMuted,
		borderColor: color.line,
		borderRadius: radius.full,
		borderStyle: "solid",
		borderWidth: 1,
		color: color.inkSoft,
		fontSize: font.sizeSm,
		fontVariantNumeric: "tabular-nums",
		paddingBlock: 3,
		paddingInline: space.xs,
	},
});

export const table = stylex.create({
	scroller: { overflowX: "auto" },
	head: {
		backgroundColor: color.surfaceMuted,
		borderRadius: radius.lg,
		color: color.inkSoft,
		fontSize: font.sizeBase,
		fontWeight: font.weightMedium,
		minHeight: 40,
	},
	line: {
		backgroundColor: { default: "transparent", ":hover": color.surfaceHover },
		borderRadius: radius.lg,
		marginBlock: 2,
		minHeight: 52,
	},
	lineSelected: { backgroundColor: color.surfaceSunken },
});

/** Circular merchant avatar used in tables and lists. */
export const avatar = stylex.create({
	base: {
		alignItems: "center",
		borderRadius: radius.full,
		display: "inline-flex",
		flex: `0 0 ${size.controlMd}`,
		fontSize: font.sizeXs,
		fontWeight: font.weightBold,
		height: size.controlMd,
		justifyContent: "center",
		letterSpacing: font.trackingTight,
		width: size.controlMd,
	},
	square: { borderRadius: radius.md },
	blue: { backgroundColor: color.tagBlueSoft, color: color.tagBlue },
	purple: { backgroundColor: color.tagPurpleSoft, color: color.tagPurple },
	amber: { backgroundColor: color.tagAmberSoft, color: color.tagAmber },
	green: { backgroundColor: color.tagGreenSoft, color: color.tagGreen },
	pink: { backgroundColor: color.tagPinkSoft, color: color.tagPink },
	slate: { backgroundColor: color.tagSlateSoft, color: color.tagSlate },
});

export const cell = stylex.create({
	editable: {
		backgroundColor: {
			default: "transparent",
			":hover": { default: null, "@media (hover: hover)": color.iconChipHover },
			":is([data-popup-open])": color.iconChipHover,
		},
		borderColor: "transparent",
		borderRadius: radius.full,
		borderStyle: "solid",
		borderWidth: 1,
		color: color.inkSoft,
		fontSize: font.sizeBase,
		fontWeight: font.weightRegular,
		gap: space.xs,
		height: size.controlLg,
		justifySelf: "start",
		marginInline: `calc(${space.xs} * -1)`,
		maxWidth: `calc(100% + ${space.md})`,
		minHeight: 0,
		minWidth: 0,
		paddingInline: 7,
	},
});

export const field = stylex.create({
	group: { display: "flex", flexDirection: "column", gap: space.xxs },
	label: { color: color.inkSoft, fontSize: font.sizeSm, fontWeight: font.weightMedium },
	optional: {
		color: color.inkFaint,
		fontSize: font.sizeXs,
		fontWeight: font.weightRegular,
		marginLeft: space.xxs,
	},
	drawerTrigger: {
		backgroundColor: "transparent",
		borderColor: color.line,
		color: color.inkSoft,
		justifyContent: "space-between",
		paddingInline: space.md,
	},
	/** Selects hide the native arrow so the chevron in `shellIcon` is the only one. */
	select: { appearance: "none", paddingRight: space.xl },
	shell: { alignItems: "center", display: "flex", position: "relative" },
	shellIcon: {
		color: color.inkFaint,
		pointerEvents: "none",
		position: "absolute",
		right: space.sm,
	},
	search: {
		alignItems: "center",
		backgroundColor: color.surfaceSunken,
		borderColor: color.line,
		borderRadius: radius.full,
		borderStyle: "solid",
		borderWidth: 1,
		color: color.inkFaint,
		display: "flex",
		gap: space.xs,
		minHeight: size.controlMd,
		paddingInline: space.sm,
		width: { default: 240, "@media (max-width: 720px)": "100%" },
		":focus-within": {
			backgroundColor: color.surface,
			borderColor: color.accentBorder,
			boxShadow: shadow.focusRing,
		},
	},
	searchInput: {
		backgroundColor: "transparent",
		borderWidth: 0,
		color: color.ink,
		fontSize: font.sizeBase,
		minWidth: 0,
		outline: "none",
		width: "100%",
		"::placeholder": { color: color.inkFaint },
	},
	pillSelect: {
		alignItems: "center",
		backgroundColor: { default: color.button, ":hover": color.buttonHover },
		borderColor: color.line,
		borderRadius: radius.full,
		borderStyle: "solid",
		borderWidth: 1,
		color: color.inkSoft,
		cursor: "pointer",
		display: "inline-flex",
		fontSize: font.sizeBase,
		fontWeight: font.weightRegular,
		gap: space.xxs,
		justifyContent: { default: null, "@media (max-width: 720px)": "space-between" },
		minHeight: size.controlMd,
		outlineColor: color.focusOutline,
		outlineOffset: 2,
		outlineStyle: { default: "none", ":has(:focus-visible)": "solid" },
		outlineWidth: 2,
		paddingInline: space.sm,
		whiteSpace: "nowrap",
	},
	bareSelect: {
		appearance: "none",
		backgroundColor: "transparent",
		borderWidth: 0,
		color: color.inkSoft,
		cursor: "pointer",
		fontSize: font.sizeBase,
		outline: "none",
	},
});

export const hoverCard = stylex.create({
	base: {
		borderRadius: radius.lg,
		boxShadow: shadow.menu,
		fontSize: font.sizeBase,
		fontVariantNumeric: "tabular-nums",
		fontWeight: font.weightRegular,
		lineHeight: font.leadingNormal,
		paddingBlock: space.sm,
		paddingInline: space.md,
	},
	heading: { display: "flex", fontWeight: font.weightSemibold, justifyContent: "space-between" },
	note: { color: color.inkSoft },
});

export const sheet = stylex.create({
	header: {
		alignItems: "center",
		display: "flex",
		height: 48,
		justifyContent: "center",
		paddingInline: space.xxxl,
		position: "relative",
	},
	drawerHeader: { height: 36 },
	headerDivider: {
		borderBottomColor: color.line,
		borderBottomStyle: "solid",
		borderBottomWidth: 1,
	},
	title: {
		fontSize: font.sizeBase,
		fontWeight: font.weightSemibold,
		lineHeight: font.leadingTight,
		margin: 0,
	},
	iconButton: {
		backgroundColor: {
			default: color.iconChip,
			":hover": { default: null, "@media (hover: hover)": color.iconChipHover },
			":active": color.iconChipHover,
		},
		color: {
			default: color.inkSoft,
			":hover": { default: null, "@media (hover: hover)": color.ink },
			":active": color.ink,
		},
		bottom: 0,
		marginBlock: "auto",
		position: "absolute",
		top: 0,
	},
	iconStart: { left: 12 },
	iconEnd: { right: 12 },
});
