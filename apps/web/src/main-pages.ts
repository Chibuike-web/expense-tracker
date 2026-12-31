import { linkOptions } from "@tanstack/react-router";
import { ChartNoAxesColumnIncreasing, Gauge, LayoutGrid, Receipt, Repeat } from "lucide-react";

export const mainPages = [
	{ label: "Overview", icon: LayoutGrid, link: linkOptions({ to: "/dashboard" }) },
	{ label: "Expenses", icon: Receipt, link: linkOptions({ to: "/expenses", search: { page: 1 } }) },
	{ label: "Recurring", icon: Repeat, link: linkOptions({ to: "/recurring" }) },
	{ label: "Reports", icon: ChartNoAxesColumnIncreasing, link: linkOptions({ to: "/reports" }) },
	{ label: "Budgets", icon: Gauge, link: linkOptions({ to: "/budgets" }) },
];
