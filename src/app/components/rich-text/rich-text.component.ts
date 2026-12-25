import { Component, computed, input } from '@angular/core';
import { textParts } from './rich-text.util';

/**
 * A text of a lesson or a question that may hold code between backticks: a short piece stays in the line, and a
 * program, whose lines are parted by ⏎, gets a block of its own.
 */
@Component({
	selector: 'app-rich-text',
	host: { class: 'block' },
	template: `
		@for (part of parts(); track $index) {
			@if (part.kind === 'block') {
				<pre
					class="my-3 overflow-x-auto rounded-lg bg-soft p-4 text-sm leading-relaxed"
					tabindex="0"
					translate="no"
				><code class="font-mono">{{ part.text }}</code></pre>
			} @else if (part.kind === 'inline') {
				<code class="rounded bg-soft px-1 font-mono text-[0.9em]" translate="no">{{ part.text }}</code>
			} @else {
				<span>{{ part.text }}</span>
			}
		}
	`,
})
export class RichTextComponent {
	readonly text = input.required<string>();

	protected readonly parts = computed(() => textParts(this.text()));
}
