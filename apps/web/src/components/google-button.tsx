import googleIcon from "../assets/google.svg";
import { useRequest } from "../hooks/use-request";
import { StatusButton } from "./status-button";

export function GoogleButton({ onDone }: { onDone: () => void }) {
	const { status, send } = useRequest({ onDone });

	return (
		<StatusButton
			done="Signed in"
			status={status}
			type="button"
			variant="tertiary"
			working="Opening Google…"
			onClick={() => send()}
		>
			<img alt="" height={16} src={googleIcon} width={16} /> Continue with Google
		</StatusButton>
	);
}
