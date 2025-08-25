import { BreadCrumbItem, ClauseData } from "../types";

export const BreadCrumbItems: BreadCrumbItem[] = [
	{ label: "CBI", href: "#" },
	{ label: "1 General", href: "#" },
	{ label: "10 Project", href: "#" },
];

export const ClauseInformation: ClauseData[] = [
	{
		id: "preamble",
		title: "Outline Project Preamble",
		content:
			"This outline specification is intended to provide general overview, direction and benchmarks for the design process with indicative material selections for the project for commercial construction projects (including commercial interiors/fit-outs), as distinguished from civil works, industrial processes, and infrastructure projects.",
		actions: ["edit", "add", "copy", "up", "down", "delete"],
	},
	{
		id: "read-all",
		title: "Read All Sections",
		content:
			"Read all general outline sections with all others in there entirety, they are not independent of each other.\n\nTo fully understand the project, it is essential to read all sections of the general outline in their entirety. Each outline section cannot be understood in isolation.",
		actions: ["edit", "add", "copy", "up", "down", "delete"],
	},
	{
		id: "restricted",
		title: "Restricted Building Work",
		content: "This project includes Restricted Building Work.",
		actions: ["edit", "add", "copy", "up", "down", "delete"],
	},
	{
		id: "safety",
		title: "Design Construction Safety",
		content:
			"The project designers are unaware of unusual or atypical features, which a reasonably experienced contractor may not be aware of, that may present a hazard or risk during a typical construction process. The Contractor is still required to undertake its own assessment, to determine if they consider there are any further safety matters and provide for these in carrying out the construction of the work.",
		actions: ["edit", "add", "copy", "up", "down", "delete"],
	},
	{
		id: "safety-matters",
		title: "Design Construction Safety Matters",
		content:
			"Refer to the project Safety in Design Risk Register for the unusual or atypical features, which a reasonably experienced contractor may not be aware of, that may present an unexpected hazard or risk during a typical construction process.\n\nProvide particular health and safety procedures and methods to mitigate these hazards or risks and specifically include them as well as any other health and safety matters in the site Health and Safety Plan. The Contractor is still required to undertake its own assessment, to determine if they consider there are further safety matters and provide for these in carrying out the construction of the work.",
		actions: ["edit", "add", "copy", "up", "down", "delete"],
	},
	{
		id: "safety-report",
		title: "Design Construction Safety Report",
		content:
			"Refer to the separate project design construction safety report.\n\nProvide health and safety procedures and methods to mitigate any hazards or risks in the report and specifically include them as well as any other health and safety matters in the site Health and Safety Plan (refer to section 1260 PROJECT MANAGEMENT for Plan requirements). The Contractor is still required to undertake its own assessment, to determine if they consider there are any further safety matters and provide for these in carrying out the construction of the work.",
		actions: ["edit", "add", "copy", "up", "down", "delete"],
	},
	{
		id: "hazards",
		title: "1.7 Principal's Known Site Hazards",
		content: "Site hazards known to the principal are: Nil",
		actions: ["edit", "add", "copy", "up", "down", "delete"],
	},
];
