import * as stylex from "@stylexjs/stylex";
import { type ReactNode, useState } from "react";
import { motion } from "../tokens.stylex";

const styles = stylex.create({
	root: {
		display: "grid",
		gridTemplateColumns: "minmax(0, 1fr)",
		gridTemplateRows: "1fr",
		transition: `grid-template-rows ${motion.fast}, opacity ${motion.fast}`,
	},
	closed: { gridTemplateRows: "0fr", opacity: 0 },
	content: { minHeight: 0, overflow: "clip", overflowClipMargin: 4 },
});

type CollapseProps = {
	children: ReactNode;
};

export function Collapse({ children }: CollapseProps) {
	const [lastChildren, setLastChildren] = useState(children);
	if (children && children !== lastChildren) setLastChildren(children);

	return (
		<div {...stylex.props(styles.root, !children && styles.closed)} inert={!children}>
			<div {...stylex.props(styles.content)}>{children || lastChildren}</div>
		</div>
	);
}
