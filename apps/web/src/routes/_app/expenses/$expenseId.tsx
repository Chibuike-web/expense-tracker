import { Button } from "@expensetracker/ui";
import * as stylex from "@stylexjs/stylex";
import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, CircleCheck, CreditCard, Fuel, MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import { avatar, btn, page, panel, tag } from "../../../ui-styles";
import { color, font, radius, space } from "../../../tokens.stylex";

const styles = stylex.create({
	header: {
		display: "flex",
		alignItems: { default: "flex-end", "@container (max-width: 800px)": "flex-start" },
		flexDirection: { default: "row", "@container (max-width: 800px)": "column" },
		gap: { default: space.xl, "@container (max-width: 800px)": space.md },
		justifyContent: "space-between",
		marginBottom: space.lg,
	},
	crumb: {
		alignItems: "center",
		color: color.inkFaint,
		display: "flex",
		fontSize: font.sizeSm,
		gap: space.xxs,
		marginBottom: space.xs,
	},
	crumbLink: { color: color.inkFaint, ":hover": { color: color.accent } },
	title: {
		color: color.ink,
		fontSize: font.sizeXl,
		fontWeight: font.weightSemibold,
		lineHeight: font.leadingTight,
	},
	subtitle: {
		color: color.inkSoft,
		fontSize: font.sizeBase,
		lineHeight: font.leadingNormal,
		marginTop: space.xxs,
	},
	layout: {
		alignItems: "start",
		display: "grid",
		gap: space.md,
		gridTemplateColumns: {
			default: "minmax(280px, .85fr) minmax(0, 1.15fr)",
			"@media (max-width: 920px)": "1fr",
		},
	},
	hero: {
		alignItems: "center",
		backgroundImage: `linear-gradient(160deg, ${color.surface} 0%, ${color.surfaceSunken} 100%)`,
		display: "flex",
		flexDirection: "column",
		padding: space.xl,
		textAlign: "center",
	},
	heroMark: {
		alignItems: "center",
		borderRadius: radius.xl,
		display: "inline-flex",
		flex: "0 0 64px",
		height: 64,
		justifyContent: "center",
		marginBottom: space.md,
		width: 64,
	},
	heroAmount: {
		color: color.ink,
		fontSize: font.sizeDisplayLg,
		fontVariantNumeric: "tabular-nums",
		fontWeight: font.weightSemibold,
		marginTop: space.md,
	},
	heroDate: { color: color.inkFaint, fontSize: font.sizeSm, marginTop: space.xs },
	heroActions: {
		display: "flex",
		flexWrap: "wrap",
		gap: space.xs,
		justifyContent: "center",
		marginTop: space.lg,
	},
	list: { marginTop: space.md },
	row: {
		alignItems: "center",
		borderTopColor: color.line,
		borderTopStyle: "solid",
		borderTopWidth: 1,
		display: "flex",
		gap: space.md,
		justifyContent: "space-between",
		paddingBlock: space.sm,
	},
	label: { color: color.inkFaint, fontSize: font.sizeBase },
	value: {
		alignItems: "center",
		color: color.ink,
		display: "inline-flex",
		fontSize: font.sizeBase,
		fontWeight: font.weightMedium,
		gap: space.xs,
		textAlign: "right",
	},
	reference: {
		color: color.inkSoft,
		fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
		fontSize: font.sizeSm,
	},
	timeline: { marginTop: space.md },
	timelineRow: {
		alignItems: "flex-start",
		display: "flex",
		gap: space.sm,
		paddingBlock: space.xs,
	},
	timelineDot: {
		backgroundColor: color.accent,
		borderRadius: radius.full,
		flex: "0 0 7px",
		height: 7,
		marginTop: space.insetXs,
		width: 7,
	},
	timelineDotMuted: { backgroundColor: color.lineStrong },
	timelineText: { color: color.ink, display: "block", fontSize: font.sizeBase },
	timelineMeta: { color: color.inkFaint, display: "block", fontSize: font.sizeSm, marginTop: 2 },
});

export const Route = createFileRoute("/_app/expenses/$expenseId")({
	component: ExpenseDetails,
});

function ExpenseDetails() {
	const { expenseId } = Route.useParams();

	return (
		<div {...stylex.props(page.root)}>
			<header {...stylex.props(styles.header)}>
				<div>
					<p {...stylex.props(styles.crumb)}>
						<Link {...stylex.props(styles.crumbLink)} search={{ page: 1 }} to="/expenses">
							Expenses
						</Link>
						<span aria-hidden="true">/</span>
						<span>Entry {expenseId}</span>
					</p>
					<h1 {...stylex.props(styles.title)}>Northside Fuel</h1>
					<p {...stylex.props(styles.subtitle)}>A closer look at this expense.</p>
				</div>
				<Link {...stylex.props(btn.quietLink)} search={{ page: 1 }} to="/expenses">
					<ArrowLeft size={15} /> Back to expenses
				</Link>
			</header>

			<section {...stylex.props(styles.layout)}>
				<article {...stylex.props(panel.base, styles.hero)}>
					<span {...stylex.props(avatar.base, avatar.amber, styles.heroMark)}>
						<Fuel size={28} />
					</span>
					<span {...stylex.props(tag.base, tag.pill, tag.positive)}>
						<CircleCheck size={13} /> Cleared
					</span>
					<strong {...stylex.props(styles.heroAmount)}>₦24,000</strong>
					<span {...stylex.props(styles.heroDate)}>August 14, 2026 · 5:18 PM</span>
					<div {...stylex.props(styles.heroActions)}>
						<Button variant="secondary" size="sm" type="button">
							<Pencil size={14} /> Edit
						</Button>
						<Button variant="secondary" size="sm" type="button">
							<Trash2 size={14} /> Delete
						</Button>
						<Button variant="secondary" size="icon" aria-label="More options" type="button">
							<MoreHorizontal size={16} />
						</Button>
					</div>
				</article>

				<div>
					<article {...stylex.props(panel.base, panel.padded)}>
						<div {...stylex.props(panel.heading)}>
							<div>
								<span {...stylex.props(panel.kicker)}>Details</span>
								<h2 {...stylex.props(panel.title)}>About this entry</h2>
							</div>
						</div>
						<dl {...stylex.props(styles.list)}>
							<div {...stylex.props(styles.row)}>
								<dt {...stylex.props(styles.label)}>Description</dt>
								<dd {...stylex.props(styles.value)}>Fuel top-up</dd>
							</div>
							<div {...stylex.props(styles.row)}>
								<dt {...stylex.props(styles.label)}>Category</dt>
								<dd {...stylex.props(styles.value)}>
									<span {...stylex.props(tag.base, tag.amber)}>Transport</span>
								</dd>
							</div>
							<div {...stylex.props(styles.row)}>
								<dt {...stylex.props(styles.label)}>Payment method</dt>
								<dd {...stylex.props(styles.value)}>
									<CreditCard size={15} /> Personal debit card
								</dd>
							</div>
							<div {...stylex.props(styles.row)}>
								<dt {...stylex.props(styles.label)}>Added by</dt>
								<dd {...stylex.props(styles.value)}>
									<span {...stylex.props(avatar.base, avatar.slate)}>CM</span> Chibuike
								</dd>
							</div>
							<div {...stylex.props(styles.row)}>
								<dt {...stylex.props(styles.label)}>Reference</dt>
								<dd {...stylex.props(styles.reference)}>EXP-{expenseId.padStart(4, "0")}</dd>
							</div>
						</dl>
					</article>

					<article {...stylex.props(panel.base, panel.padded)} style={{ marginTop: 16 }}>
						<div {...stylex.props(panel.heading)}>
							<div>
								<span {...stylex.props(panel.kicker)}>History</span>
								<h2 {...stylex.props(panel.title)}>Activity</h2>
							</div>
						</div>
						<div {...stylex.props(styles.timeline)}>
							<div {...stylex.props(styles.timelineRow)}>
								<span {...stylex.props(styles.timelineDot)} />
								<span>
									<strong {...stylex.props(styles.timelineText)}>Expense recorded</strong>
									<small {...stylex.props(styles.timelineMeta)}>Aug 14, 2026 · 5:18 PM</small>
								</span>
							</div>
							<div {...stylex.props(styles.timelineRow)}>
								<span {...stylex.props(styles.timelineDot, styles.timelineDotMuted)} />
								<span>
									<strong {...stylex.props(styles.timelineText)}>Categorized as Transport</strong>
									<small {...stylex.props(styles.timelineMeta)}>Aug 14, 2026 · 5:19 PM</small>
								</span>
							</div>
						</div>
					</article>
				</div>
			</section>
		</div>
	);
}
