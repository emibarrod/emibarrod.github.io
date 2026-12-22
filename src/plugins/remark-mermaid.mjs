import { visit } from 'unist-util-visit';

function escapeHtml(value) {
	return value
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;');
}

export function remarkMermaid() {
	return function (tree) {
		visit(tree, 'code', (node, index, parent) => {
			if (!parent || typeof index !== 'number') return;
			if (node.lang?.toLowerCase() !== 'mermaid') return;

			const encoded = escapeHtml(node.value);
			parent.children[index] = {
				type: 'html',
				value: `<div class="mermaid-diagram" data-mermaid><pre class="mermaid">${encoded}</pre></div>`,
			};
		});
	};
}
