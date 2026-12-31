import { Button } from "@expensetracker/ui";
import { Link } from "@tanstack/react-router";
import * as stylex from "@stylexjs/stylex";
import { page } from "../ui-styles";
import { EmptyState } from "./empty-state";

export function NotFound() {
	return (
		<div {...stylex.props(page.root, page.fill)}>
			<EmptyState
				illustration="missing"
				title="This page isn't here"
				copy="The link may be old, or the address has a typo."
				action={
					<Button size="sm" nativeButton={false} render={<Link to="/dashboard" />}>
						Go to Overview
					</Button>
				}
			/>
		</div>
	);
}
