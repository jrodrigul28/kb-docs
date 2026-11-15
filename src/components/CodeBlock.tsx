"use client";

import {
	Children,
	isValidElement,
	useEffect,
	useRef,
	useState,
	type ReactNode,
} from "react";
import MermaidDiagram from "./MermaidDiagram";

type CodeElementProps = {
	className?: string;
	children?: ReactNode;
};

function getMermaidSource(children: ReactNode) {
	const codeElement = Children.toArray(children).find(
		(child) =>
			isValidElement<CodeElementProps>(child) &&
			child.props.className?.split(/\s+/).includes("language-mermaid"),
	);

	if (!isValidElement<CodeElementProps>(codeElement)) {
		return null;
	}

	return typeof codeElement.props.children === "string"
		? codeElement.props.children
		: null;
}

export default function CodeBlock({ children }: { children: ReactNode }) {
	const preRef = useRef<HTMLPreElement>(null);
	const timeoutRef = useRef<number | null>(null);
	const [copied, setCopied] = useState(false);
	const mermaidSource = getMermaidSource(children);

	useEffect(() => {
		return () => {
			if (timeoutRef.current !== null) {
				window.clearTimeout(timeoutRef.current);
			}
		};
	}, []);

	async function handleCopy() {
		const text = preRef.current?.innerText ?? "";
		if (!text) {
			return;
		}

		await navigator.clipboard.writeText(text);
		setCopied(true);

		if (timeoutRef.current !== null) {
			window.clearTimeout(timeoutRef.current);
		}

		timeoutRef.current = window.setTimeout(() => {
			setCopied(false);
		}, 2000);
	}

	return (
		<div className="group relative mb-6">
			{mermaidSource !== null ? (
				<MermaidDiagram source={mermaidSource} />
			) : null}

			<pre
				ref={preRef}
				className="overflow-x-auto rounded-xl border border-[#e8e8e5] bg-[#f7f7f5] p-4 text-sm text-zinc-800"
			>
				{children}
			</pre>

			<button
				type="button"
				onClick={handleCopy}
				className="absolute right-3 top-3 rounded-md border border-[#dcdcd8] bg-white px-2.5 py-1 text-xs text-gray-600 opacity-0 transition group-hover:opacity-100 hover:bg-gray-50 hover:text-black focus-visible:opacity-100"
				aria-label="Copy code"
			>
				{copied ? "Copied" : "Copy"}
			</button>
		</div>
	);
}
