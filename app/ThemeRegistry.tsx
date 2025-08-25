"use client";
import createCache from "@emotion/cache";
import { CacheProvider } from "@emotion/react";
import type { SerializedStyles } from "@emotion/serialize";
import { useServerInsertedHTML } from "next/navigation";
import * as React from "react";

// Ensures Emotion style tags are injected consistently during SSR to avoid hydration mismatches.
export default function ThemeRegistry({ children }: { children: React.ReactNode }) {
	const [{ cache, flush }] = React.useState(() => {
		const cache = createCache({ key: "mui", prepend: true });
		cache.compat = true;
		const prevInsert = cache.insert;
		let inserted: string[] = [];
		// Narrow types based on Emotion's internal signature: (selector, serialized, sheet, shouldCache) but we only need serialized
		cache.insert = function selectorInsert(selector: string, serialized: SerializedStyles, sheet: unknown, shouldCache?: boolean) {
			if (cache.inserted[serialized.name] === undefined) inserted.push(serialized.name);
			return (prevInsert as (selector: string, serialized: SerializedStyles, sheet: unknown, shouldCache?: boolean) => string | void)(
				selector,
				serialized,
				sheet,
				shouldCache,
			);
		};
		const flush = () => {
			const prev = inserted;
			inserted = [];
			return prev;
		};
		return { cache, flush };
	});

	useServerInsertedHTML(() => {
		const names = flush();
		if (names.length === 0) return null;
		return (
			<style
				data-emotion={`${cache.key} ${names.join(" ")}`}
				// biome-ignore lint/security/noDangerouslySetInnerHtml: Emotion SSR injection
				dangerouslySetInnerHTML={{
					__html: names.map((name) => cache.inserted[name]).join(" "),
				}}
			/>
		);
	});

	return <CacheProvider value={cache}>{children}</CacheProvider>;
}
