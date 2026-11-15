"use client";

import { useEffect, useId, useState } from "react";

export default function MermaidDiagram({ source }: { source: string }) {
	const reactId = useId();
	const [svg, setSvg] = useState("");
	const [hasError, setHasError] = useState(false);

	useEffect(() => {
		let canceled = false;

		async function renderDiagram() {
			try {
				// Load Mermaid only for Mermaid code fences.
				const { default: mermaid } = await import("mermaid");
				mermaid.initialize({
					startOnLoad: false,
					securityLevel: "strict",
					theme: "neutral",
				});
				const result = await mermaid.render(
					`mermaid-${reactId.replace(/:/g, "")}`,
					source,
				);

				if (!canceled) {
					setSvg(result.svg);
					setHasError(false);
				}
			} catch (error) {
				console.error("Failed to render Mermaid diagram", error);
				if (!canceled) {
					setHasError(true);
				}
			}
		}

		void renderDiagram();

		return () => {
			canceled = true;
		};
	}, [reactId, source]);

	return (
		<div className="mb-4 overflow-x-auto rounded-xl border border-[#e8e8e5] bg-white p-4">
			{svg ? (
				<div
					role="img"
					aria-label="Rendered Mermaid diagram"
					className="[&_svg]:mx-auto [&_svg]:max-w-full"
					dangerouslySetInnerHTML={{ __html: svg }}
				/>
			) : hasError ? (
				<p role="alert" className="text-sm text-red-700">
					This Mermaid diagram could not be rendered. Its source is available
					below.
				</p>
			) : (
				<p role="status" className="sr-only">
					Rendering Mermaid diagram
				</p>
			)}
		</div>
	);
}
