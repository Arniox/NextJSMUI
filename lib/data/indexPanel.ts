export interface IndexPanelDataItem {
	id: string;
	title: string;
	iconType: "folder" | "description";
	count?: number;
	children?: IndexPanelDataItem[];
}

export const IndexPanelData: IndexPanelDataItem[] = [
	{
		id: "cbi",
		title: "CBI",
		iconType: "folder",
		children: [
			{
				id: "general",
				title: "1 General",
				iconType: "folder",
				children: [
					{ id: "project", title: "10 Project", iconType: "description", count: 15 },
					{ id: "submittals", title: "11 Submittals", iconType: "description", count: 8 },
					{ id: "quality", title: "12 Quality Control", iconType: "description", count: 12 },
				],
			},
			{
				id: "existing",
				title: "2 Existing Conditions",
				iconType: "folder",
				children: [
					{ id: "investigation", title: "20 Investigation", iconType: "description", count: 5 },
					{ id: "demolition", title: "21 Demolition", iconType: "description", count: 3 },
				],
			},
		],
	},
];
