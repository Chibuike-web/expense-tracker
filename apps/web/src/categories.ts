import * as stylex from "@stylexjs/stylex";
import { color } from "./tokens.stylex";

export const categoryDot = stylex.create({
	purple: { backgroundColor: color.tagPurple },
	green: { backgroundColor: color.tagGreen },
	amber: { backgroundColor: color.tagAmber },
	blue: { backgroundColor: color.tagBlue },
	pink: { backgroundColor: color.tagPink },
});

// Placeholder data until categories come from the API.
export const categories = [
	{ label: "Housing", dot: categoryDot.purple, count: 1 },
	{ label: "Food", dot: categoryDot.green, count: 8 },
	{ label: "Transport", dot: categoryDot.amber, count: 5 },
	{ label: "Utilities", dot: categoryDot.blue, count: 4 },
	{ label: "Lifestyle", dot: categoryDot.pink, count: 6 },
];
