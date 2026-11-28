import * as stylex from "@stylexjs/stylex";
import type { ReactNode } from "react";
import { color, font, radius, size, space } from "../tokens.stylex";
import { avatar } from "../ui-styles";

export type BannerPill = {
	icon: ReactNode;
	tone: "green" | "purple" | "blue";
	label: string;
};

type BannerProps = {
	label: string;
	amount: string;
	description: ReactNode;
	pillRows: BannerPill[][];
};

const styles = stylex.create({
	banner: {
		alignItems: { default: "center", "@container (max-width: 1000px)": "flex-start" },
		backgroundImage: `linear-gradient(100deg, ${color.heroFrom} 0%, ${color.heroTo} 100%)`,
		borderRadius: radius.xxl,
		columnGap: space.xl,
		display: "flex",
		flexDirection: { default: "row", "@container (max-width: 1000px)": "column" },
		justifyContent: "space-between",
		marginBottom: space.md,
		padding: { default: space.lg, "@media (max-width: 720px)": space.md },
		rowGap: space.lg,
	},
	summary: { display: "flex", flexDirection: "column", gap: space.xs },
	label: {
		color: color.ink,
		display: "block",
		fontSize: font.sizeBase,
		fontWeight: font.weightMedium,
		lineHeight: font.lineLg,
	},
	amount: {
		color: color.ink,
		display: "block",
		fontSize: { default: font.sizeDisplayXl, "@media (max-width: 560px)": font.sizeDisplay },
		fontVariantNumeric: "tabular-nums",
		fontWeight: font.weightBold,
		lineHeight: font.leadingNone,
	},
	description: {
		color: color.heroInkSoft,
		fontSize: font.sizeBase,
		fontVariantNumeric: "tabular-nums",
		lineHeight: font.lineLg,
	},
	pills: {
		alignItems: { default: "flex-end", "@container (max-width: 1000px)": "flex-start" },
		display: "flex",
		flexDirection: "column",
		gap: space.sm,
		listStyle: "none",
		marginBlock: 0,
		marginInlineEnd: 0,
		marginInlineStart: { default: "auto", "@container (max-width: 1000px)": 0 },
		maxWidth: "100%",
		minWidth: 0,
		padding: 0,
	},
	pillRow: {
		display: "flex",
		flexWrap: "wrap",
		gap: space.sm,
		justifyContent: { default: "flex-end", "@container (max-width: 1000px)": "flex-start" },
		maxWidth: "100%",
		minWidth: 0,
	},
	pill: {
		alignItems: "center",
		backgroundColor: color.glass,
		borderColor: color.glassBorder,
		borderRadius: radius.full,
		borderStyle: "solid",
		borderWidth: 1,
		color: color.ink,
		display: "inline-flex",
		fontSize: font.sizeBase,
		fontWeight: font.weightMedium,
		gap: space.xs,
		height: size.controlXl,
		lineHeight: font.lineLg,
		maxWidth: "100%",
		minWidth: 0,
		paddingInlineEnd: space.insetMd,
		paddingInlineStart: space.xxs,
		whiteSpace: "nowrap",
	},
	pillLabel: { minWidth: 0, overflow: "hidden", textOverflow: "ellipsis" },
	green: { backgroundColor: color.positiveSoft, color: color.positive },
});

const tones = {
	green: styles.green,
	purple: avatar.purple,
	blue: avatar.blue,
};

export function Banner({ label, amount, description, pillRows }: BannerProps) {
	return (
		<section {...stylex.props(styles.banner)} aria-label={label}>
			<div {...stylex.props(styles.summary)}>
				<span {...stylex.props(styles.label)}>{label}</span>
				<strong {...stylex.props(styles.amount)}>{amount}</strong>
				<p {...stylex.props(styles.description)}>{description}</p>
			</div>

			<ul {...stylex.props(styles.pills)} aria-label="Highlights">
				{pillRows.map((row, index) => (
					<li key={index} {...stylex.props(styles.pillRow)}>
						{row.map((pill) => (
							<span key={pill.label} {...stylex.props(styles.pill)}>
								<span {...stylex.props(avatar.base, tones[pill.tone])} aria-hidden="true">
									{pill.icon}
								</span>
								<span {...stylex.props(styles.pillLabel)}>{pill.label}</span>
							</span>
						))}
					</li>
				))}
			</ul>
		</section>
	);
}
