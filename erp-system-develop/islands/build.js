import { buildIslands } from "@framework/ui/vite/island";

await buildIslands({
	app: "erp_system",
	root: import.meta.dirname,
	entries: {
		"erp_system.bom_browser": "src/bom_browser/index.js",
		"erp_system.project_costing": "src/project_costing/index.js",
		"erp_system.project_overview": "src/project_overview/index.js",
	},
	production: process.argv.includes("--production"),
	watch: process.argv.includes("--watch"),
});
