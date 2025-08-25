export interface TreeItem {
	id: string;
	title: string;
	icon: React.ReactNode;
	children?: TreeItem[];
	count?: number;
}

export interface BreadCrumbItem {
	label: string;
	href: string;
}

export interface ClauseData {
	id: string;
	title: string;
	content: string;
	actions: string[];
}

export interface ProductData {
	id: number;
	name: string;
	company: string;
	description: string;
	image: string;
	isPartner: boolean;
}

export interface TopBarProps {
	userName?: string;
	companyName?: string;
}

export interface IndexPanelProps {
	className?: string;
}

export interface EditingStationProps {
	className?: string;
}

export interface MiProductsProps {
	className?: string;
}

export interface WorkspaceProps {
	className?: string;
}

export interface FooterProps {
	className?: string;
}

export interface AppProps {
	className?: string;
}
