import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/_app/expenses")({
	component: ExpensesPage,
});

function ExpensesPage() {
	return <Outlet />;
}
