import { defineConfig } from "vite-plus";

export default defineConfig({
	fmt: {
		useTabs: true,
		tabWidth: 4,
		printWidth: 120,
		semi: true,
		singleQuote: false,
		ignorePatterns: ["node_modules/**", "*.md", "store/**"],
	},
	lint: {
		ignorePatterns: ["node_modules/**", "store/**"],
		options: { typeAware: true, typeCheck: true },
		plugins: ["typescript", "import"],
		rules: { "typescript/no-explicit-any": "off" },
	},
});
