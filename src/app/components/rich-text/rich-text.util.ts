export interface TextPart {
	kind: 'text' | 'inline' | 'block';
	text: string;
}

/** Splits a text at its backticks. A part of code with ⏎ in it is a program of several lines. */
export function textParts(text: string): TextPart[] {
	return text
		.split('`')
		.map((part, i): TextPart => {
			if (i % 2 === 0) return { kind: 'text', text: part };
			return part.includes('⏎')
				? { kind: 'block', text: part.replaceAll('⏎', '\n') }
				: { kind: 'inline', text: part };
		})
		.filter((part) => part.text !== '');
}

/** The same text for places that show no code, for example an address or a message. */
export function plainText(text: string): string {
	return text.replaceAll('`', '').replace(/⏎\s*/g, '; ');
}
