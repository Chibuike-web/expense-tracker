import { useState } from "react";

export function useRowSelection<Id>(visibleIds: Id[]) {
	const [selected, setSelected] = useState<Id[]>([]);
	const allSelected = visibleIds.length > 0 && visibleIds.every((id) => selected.includes(id));
	const someSelected = !allSelected && visibleIds.some((id) => selected.includes(id));

	function toggleAll() {
		setSelected((previous) => {
			const others = previous.filter((id) => !visibleIds.includes(id));
			return allSelected ? others : [...others, ...visibleIds];
		});
	}

	function toggleRow(id: Id) {
		setSelected((previous) =>
			previous.includes(id) ? previous.filter((value) => value !== id) : [...previous, id],
		);
	}

	function clear() {
		setSelected([]);
	}

	return { selected, allSelected, someSelected, toggleAll, toggleRow, clear };
}
