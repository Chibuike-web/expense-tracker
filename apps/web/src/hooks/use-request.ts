import { useEffect, useEffectEvent, useState } from "react";

export type RequestStatus = "idle" | "working" | "done" | "returning";

type RequestOptions = {
	onDone?: () => void;
	onError?: (error: unknown) => void;
};

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export function useRequest({ onDone, onError }: RequestOptions = {}) {
	const [status, setStatus] = useState<RequestStatus>("idle");

	const leaveDone = useEffectEvent(() => {
		if (onDone) onDone();
		else setStatus("returning");
	});

	useEffect(() => {
		if (status === "done") {
			const timer = setTimeout(() => leaveDone(), 1200);
			return () => clearTimeout(timer);
		}
		if (status === "returning") {
			const timer = setTimeout(() => setStatus("idle"), 800);
			return () => clearTimeout(timer);
		}
	}, [status]);

	async function send(request?: () => void | Promise<void>) {
		if (status === "working" || status === "done") return;
		setStatus("working");
		try {
			// Placeholder delay until requests go to the API.
			await wait(1200);
			await request?.();
			setStatus("done");
		} catch (error) {
			onError?.(error);
			setStatus("returning");
		}
	}

	return { status, send };
}
