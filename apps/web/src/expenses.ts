export type Expense = {
	id: number;
	date: Date;
	name: string;
	description: string;
	category: string;
	amount: number;
	recurring?: boolean;
	needsReview?: boolean;
};

// Placeholder data until expenses come from the API.
export const expenses: Expense[] = [
	{ id: 1, date: new Date(2026, 7, 12), name: "Urban Apartments", description: "August rent", category: "Housing", amount: 180000, recurring: true },
	{ id: 2, date: new Date(2026, 7, 15), name: "Green Basket Market", description: "Weekly groceries", category: "Food", amount: 38500 },
	{ id: 3, date: new Date(2026, 7, 6), name: "Pulse Gym", description: "Monthly membership", category: "Lifestyle", amount: 25000, recurring: true },
	{
		id: 4,
		date: new Date(2026, 7, 14),
		name: "Northside Fuel",
		description: "Fuel top-up on the way to Ibadan for Tobi's wedding, paid cash at the second station",
		category: "Transport",
		amount: 24000,
		needsReview: true,
	},
	{ id: 5, date: new Date(2026, 7, 3), name: "Fibrelink Internet", description: "Home broadband", category: "Utilities", amount: 22000, recurring: true },
	{ id: 6, date: new Date(2026, 7, 5), name: "Northside Fuel", description: "Fuel top-up", category: "Transport", amount: 20000 },
	{ id: 7, date: new Date(2026, 7, 1), name: "Green Basket Market", description: "Weekly groceries", category: "Food", amount: 18000 },
	{ id: 8, date: new Date(2026, 7, 10), name: "Lagos Power Co.", description: "Prepaid electricity", category: "Utilities", amount: 15000 },
	{ id: 9, date: new Date(2026, 7, 11), name: "Mama Put Kitchen", description: "Team lunch", category: "Food", amount: 12000 },
	{ id: 10, date: new Date(2026, 7, 7), name: "Lekki Cinema", description: "Movie night", category: "Lifestyle", amount: 9000 },
	{ id: 11, date: new Date(2026, 7, 13), name: "CityRide", description: "Trip to Victoria Island", category: "Transport", amount: 6200 },
	{ id: 12, date: new Date(2026, 7, 13), name: "The Daily Grind", description: "Coffee", category: "Food", amount: 3000 },
	{ id: 13, date: new Date(2026, 7, 8), name: "CityRide", description: "Airport drop-off", category: "Transport", amount: 8000 },
	{ id: 14, date: new Date(2026, 7, 3), name: "Mama Put Kitchen", description: "Lunch with Kemi", category: "Food", amount: 7000 },
	{ id: 15, date: new Date(2026, 7, 4), name: "CityRide", description: "Trip to Yaba", category: "Transport", amount: 6800 },
	{ id: 16, date: new Date(2026, 7, 9), name: "Mama Put Kitchen", description: "Sunday takeaway", category: "Food", amount: 6700 },
	{ id: 17, date: new Date(2026, 7, 7), name: "Green Basket Market", description: "Fruit and bread", category: "Food", amount: 6000 },
	{ id: 18, date: new Date(2026, 7, 12), name: "AquaPure Water", description: "Water delivery", category: "Utilities", amount: 5500 },
	{ id: 19, date: new Date(2026, 7, 1), name: "Skyline Mobile", description: "Phone data", category: "Utilities", amount: 5000 },
	{ id: 20, date: new Date(2026, 7, 2), name: "The Daily Grind", description: "Breakfast", category: "Food", amount: 4800 },
	{ id: 21, date: new Date(2026, 7, 7), name: "Corner Barbers", description: "Haircut", category: "Lifestyle", amount: 1800 },
	{ id: 22, date: new Date(2026, 7, 9), name: "Page One Books", description: "Magazine", category: "Lifestyle", amount: 1800 },
	{ id: 23, date: new Date(2026, 7, 11), name: "Streamly", description: "Film rental", category: "Lifestyle", amount: 1500 },
	{ id: 24, date: new Date(2026, 7, 4), name: "Kite Arcade", description: "Games", category: "Lifestyle", amount: 900 },
];
