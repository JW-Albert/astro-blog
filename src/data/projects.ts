// Curated portfolio shown on /projects. Descriptions are kept short enough to
// fit one line in the two-column desktop layout.

const GITHUB_URL = "https://github.com/JW-Albert";

export interface Bilingual {
	en: string;
	zh: string;
}

export interface Project {
	name: Bilingual;
	desc: Bilingual;
	tech: string[];
	href: string;
}

export interface ProjectGroup {
	title: Bilingual;
	projects: Project[];
}

const same = (text: string): Bilingual => ({ en: text, zh: text });

export const projectGroups: ProjectGroup[] = [
	{
		title: { en: "Data acquisition and PHM", zh: "資料採集與健康預測" },
		projects: [
			{
				name: { en: "ProWaveDAQ real-time vibration acquisition", zh: "ProWaveDAQ 即時振動採集" },
				desc: {
					en: "Reads a sensor over Modbus RTU, with live charts and CSV archiving.",
					zh: "透過 Modbus RTU 讀取感測器，即時繪製多通道曲線並存成 CSV。",
				},
				tech: ["Python", "Flask", "Modbus RTU"],
				href: `${GITHUB_URL}/ProWaveDAQ-Python-Visualization-Unit`,
			},
			{
				name: { en: "PET-7H24M acquisition and visualization", zh: "PET-7H24M 採集與視覺化" },
				desc: {
					en: "Reads an ICP DAS PET-7H24M over TCP/IP, optimized for ARM64.",
					zh: "針對 ARM64 Linux 優化，透過 TCP/IP 讀取泓格 PET-7H24M。",
				},
				tech: ["Python", "Flask", "TCP/IP"],
				href: `${GITHUB_URL}/ICP-DAS_PET-7H24M_Python-Visualization-Unit`,
			},
			{
				name: { en: "NI-DAQ C++ acquisition library", zh: "NI-DAQ C++ 採集函式庫" },
				desc: {
					en: "A simplified multi-channel, multithreaded API for Windows and Linux.",
					zh: "簡化的多通道 API 與多執行緒處理，支援 Windows 與 Linux。",
				},
				tech: ["C++", "NI-DAQmx"],
				href: `${GITHUB_URL}/NiDAQ-C-Package-Unit`,
			},
			{
				name: { en: "DAQUtility multi-source acquisition", zh: "DAQUtility 多來源同步採集" },
				desc: {
					en: "Captures from NI-DAQ and multiple ALSA devices into CSV files.",
					zh: "同時從 NI-DAQ 與多組 ALSA 音訊裝置擷取資料，存成 CSV。",
				},
				tech: ["C++", "NI-DAQ", "ALSA"],
				href: `${GITHUB_URL}/DAQ-Utility`,
			},
		],
	},
	{
		title: { en: "Cloud, IoT and edge", zh: "雲端、物聯網與邊緣運算" },
		projects: [
			{
				name: { en: "AWS Greengrass NI-DAQ component", zh: "AWS Greengrass NI-DAQ 元件" },
				desc: {
					en: "A Greengrass v2 edge component that streams NI data to the cloud.",
					zh: "搭配 NI 硬體的 Greengrass v2 邊緣元件，資料即時串流上雲。",
				},
				tech: ["AWS Greengrass v2", "Python"],
				href: `${GITHUB_URL}/aws_ggc-daq-NIDAQ-python`,
			},
			{
				name: same("IoT Device Shadow"),
				desc: {
					en: "Self-hosted device shadow. The ESP32 keeps working offline.",
					zh: "自架版的 Device Shadow，斷線後 ESP32 仍能在本地驅動繼電器。",
				},
				tech: ["Flask", "ESP32", "PlatformIO"],
				href: `${GITHUB_URL}/113-2_FCU_IOT-Shadow-Display-UnixFinal`,
			},
			{
				name: same("Home Monitor"),
				desc: {
					en: "Collects and displays environmental sensor data at home.",
					zh: "蒐集並呈現環境感測資料的居家監控系統。",
				},
				tech: ["Flask", "Vue"],
				href: `${GITHUB_URL}/home-monitor`,
			},
			{
				name: same("Nextcloud on AWS"),
				desc: {
					en: "Self-hosted Nextcloud provisioned with EC2, S3, and IAM roles.",
					zh: "以 Terraform 部署自架 Nextcloud，包含 EC2、S3 與 IAM 角色。",
				},
				tech: ["Terraform", "AWS"],
				href: `${GITHUB_URL}/Terraform-aws-nextCloud`,
			},
		],
	},
	{
		title: { en: "Full-stack web apps", zh: "全端網頁應用" },
		projects: [
			{
				name: same("Company of One"),
				desc: {
					en: "A multi-tenant SaaS for quotes, orders, inventory, and VAT exports.",
					zh: "給一人公司的多租戶 SaaS，整合報價、訂單、進銷存與報稅資料。",
				},
				tech: ["FastAPI", "PostgreSQL", "React"],
				href: "https://www.prisvalis.com/CoO",
			},
			{
				name: { en: "FCU EMS emergency reporting", zh: "逢甲 EMS 緊急事件通報" },
				desc: {
					en: "Sends campus rescue cases to LINE and Discord in seconds.",
					zh: "為校園救護隊上線的系統，數秒內將案件廣播至 LINE 與 Discord。",
				},
				tech: ["Flask", "LINE Bot", "Cloudflare Zero Trust"],
				href: `${GITHUB_URL}/ems.fcuems.tw`,
			},
			{
				name: { en: "Jiu-Pluck campus meetups", zh: "Jiu-Pluck 校園揪團" },
				desc: {
					en: "Student meetups with class schedules, calendar sync, and Discord.",
					zh: "支援私人揪團與公開活動，整合課表、行事曆同步與 Discord 通知。",
				},
				tech: ["FastAPI", "React", "TypeScript"],
				href: `${GITHUB_URL}/Jiu-Pluck`,
			},
			{
				name: { en: "Split-Wise bill splitter", zh: "Split-Wise 多人分帳" },
				desc: {
					en: "Passwordless login, room management, and automatic settlement.",
					zh: "免密碼的 Email OTP 登入、房間管理，並自動配對結算。",
				},
				tech: ["Flask", "SQLite", "Alpine.js"],
				href: `${GITHUB_URL}/Split-Wise`,
			},
			{
				name: { en: "Short link service", zh: "短網址服務" },
				desc: {
					en: "Custom slugs, an admin dashboard, and visit analytics.",
					zh: "自訂短碼、管理後台與訪問統計，並防護常見的網頁攻擊與濫用。",
				},
				tech: ["FastAPI", "PostgreSQL"],
				href: `${GITHUB_URL}/short-link`,
			},
			{
				name: same("Smart Stamp"),
				desc: {
					en: "Verifiable digital stamps with a signing server and TypeScript SDK.",
					zh: "可驗證的數位印章，含簽章伺服器、管理後台與 TypeScript SDK。",
				},
				tech: ["FastAPI", "Vue 3", "RS256"],
				href: `${GITHUB_URL}/Smart-Stamp-SaaS-Solution`,
			},
		],
	},
	{
		title: { en: "Tooling and DevOps", zh: "工具與 DevOps" },
		projects: [
			{
				name: same("Linux-Setup"),
				desc: {
					en: "One-shot Debian and Ubuntu setup: hardened SSH, firewall, Docker.",
					zh: "一鍵設定 Debian 與 Ubuntu 伺服器，含 SSH 強化、防火牆與 Docker。",
				},
				tech: ["Shell", "Debian", "Docker"],
				href: `${GITHUB_URL}/Linux-Setup`,
			},
			{
				name: same("git-ai-hook"),
				desc: {
					en: "Drafts commit messages from the staged diff, with no dependencies.",
					zh: "依暫存區 diff 生成 commit 訊息的 Git hook，只使用 Python 標準函式庫。",
				},
				tech: ["Python", "Gemini API"],
				href: `${GITHUB_URL}/git-ai-hook`,
			},
		],
	},
];

/** Home page picks, with fuller descriptions than the /projects list. */
export const waveProject: Project = {
	name: { en: "ProWaveDAQ real-time vibration acquisition", zh: "ProWaveDAQ 即時振動採集" },
	desc: {
		en: "The sensor sends 7,812 samples per second, more than a browser needs to draw. The system stores every sample and sends one in fifty to the page, cutting transfer by 98%.",
		zh: "感測器每秒送出 7,812 筆資料，瀏覽器不需要全部畫出來。系統完整保存每一筆，只把五十分之一送到前端，傳輸量減少 98%。",
	},
	tech: ["Python", "Flask", "Modbus RTU", "MariaDB"],
	href: `${GITHUB_URL}/ProWaveDAQ-Python-Visualization-Unit`,
};

export const selectedProjects: Project[] = [
	{
		name: { en: "FCU EMS emergency reporting", zh: "逢甲 EMS 緊急事件通報" },
		desc: {
			en: "A live system for the campus rescue team. The form asks one question per screen and sends the case to LINE and Discord.",
			zh: "為逢甲大學衛保救護隊實際上線的系統。一頁一問的填報介面，數秒內把案件廣播至 LINE 與 Discord。",
		},
		tech: ["Flask", "LINE Bot", "Cloudflare Zero Trust"],
		href: `${GITHUB_URL}/ems.fcuems.tw`,
	},
	{
		name: same("Company of One"),
		desc: {
			en: "A multi-tenant SaaS for one-person companies, covering quotes, orders, inventory, and VAT filing exports. The backend has more than 900 tests.",
			zh: "給一人公司的多租戶 SaaS，整合報價、訂單、進銷存與報稅資料。後端有 900 多項測試。",
		},
		tech: ["FastAPI", "PostgreSQL", "React"],
		href: "https://www.prisvalis.com/CoO",
	},
];
