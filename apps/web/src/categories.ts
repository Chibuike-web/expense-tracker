import * as stylex from "@stylexjs/stylex";
import { Car, Heart, House, Utensils, Zap } from "lucide-react";
import { color } from "./tokens.stylex";

export const categoryDot = stylex.create({
	purple: { backgroundColor: color.tagPurple },
	green: { backgroundColor: color.tagGreen },
	amber: { backgroundColor: color.tagAmber },
	blue: { backgroundColor: color.tagBlue },
	pink: { backgroundColor: color.tagPink },
});

const categoryTile = stylex.create({
	purple: { backgroundColor: color.tagPurpleSoft, color: color.tagPurple },
	green: { backgroundColor: color.tagGreenSoft, color: color.tagGreen },
	amber: { backgroundColor: color.tagAmberSoft, color: color.tagAmber },
	blue: { backgroundColor: color.tagBlueSoft, color: color.tagBlue },
	pink: { backgroundColor: color.tagPinkSoft, color: color.tagPink },
});

// Placeholder data until categories come from the API.
export const categories = [
	{ label: "Housing", dot: categoryDot.purple, tile: categoryTile.purple, icon: House, count: 1 },
	{ label: "Food", dot: categoryDot.green, tile: categoryTile.green, icon: Utensils, count: 8 },
	{ label: "Transport", dot: categoryDot.amber, tile: categoryTile.amber, icon: Car, count: 5 },
	{ label: "Utilities", dot: categoryDot.blue, tile: categoryTile.blue, icon: Zap, count: 4 },
	{ label: "Lifestyle", dot: categoryDot.pink, tile: categoryTile.pink, icon: Heart, count: 6 },
];
