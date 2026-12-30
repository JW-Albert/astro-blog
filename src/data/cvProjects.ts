// Résumé projects (mirrors the PDF), grouped by context. Shown on /cv.
import type { ProjectGroup } from "./projects";

export const cvProjectGroups: ProjectGroup[] = [
	{
		title: { en: "Prisvalis LTD.", zh: "算力有限公司" },
		projects: [
			{
				name: { en: "Company of One (CoO)", zh: "Company of One (CoO)" },
				desc: {
					en: "A multi-tenant SaaS I designed and built for one-person companies, covering quotes, orders, inventory, and VAT filing exports. A repository layer and PostgreSQL Row Level Security keep each company's data separate. Audit logs form a SHA-256 hash chain anchored to a separate Cloudflare D1 database, so later tampering can be detected. Backed by 900+ pytest tests.",
					zh: "獨立設計與開發的多租戶 SaaS，為一人公司整合報價、訂單、進銷存與 401 申報資料匯出。以 Repository 層搭配 PostgreSQL Row Level Security 雙層隔離各公司資料；稽核紀錄以 SHA-256 雜湊鏈串接，並定期將鏈頭錨定至獨立的 Cloudflare D1，使事後竄改可被偵測。後端撰寫 900 多項 pytest 測試。",
				},
				tech: ["FastAPI", "PostgreSQL", "Redis", "React 19", "Cloudflare Workers", "GitHub Actions"],
				href: "https://www.prisvalis.com/CoO",
			},
		],
	},
	{
		title: { en: "Work", zh: "工作經歷" },
		projects: [
			{
				name: { en: "ProWaveDAQ-Python-Package-Unit", zh: "ProWaveDAQ-Python-Package-Unit" },
				desc: {
					en: "A self-built Python driver for ProWave DAQ devices, wrapping the hardware communication interface behind one API.",
					zh: "針對 ProWave DAQ 設備自製的 Python 讀取套件，封裝硬體通訊介面，提供統一的資料存取 API，降低應用對硬體的依賴。",
				},
				tech: ["Python", "Package", "Hardware"],
				href: "https://github.com/JW-Albert/ProWaveDAQ-Python-Package-Unit",
			},
			{
				name: { en: "NiDAQ-C-Package-Unit", zh: "NiDAQ-C-Package-Unit" },
				desc: {
					en: "A self-built NI-DAQ reader in C, operating the low-level hardware interface directly for high-performance acquisition in performance-sensitive embedded environments.",
					zh: "以 C 語言自製的 NI DAQ 感測器讀取套件，直接操作底層硬體介面，具備高效能資料擷取能力，適用於對效能敏感的嵌入式環境。",
				},
				tech: ["C", "NI-DAQ", "Hardware"],
				href: "https://github.com/JW-Albert/NiDAQ-C-Package-Unit",
			},
			{
				name: { en: "ICP-DAS_PET-AR400", zh: "ICP-DAS_PET-AR400" },
				desc: {
					en: "A C reader for ICP DAS PET-AR400 industrial controllers, implementing communication and control with industrial-grade I/O devices for factory equipment monitoring.",
					zh: "針對泓格科技 PET-AR400 工業控制器開發的 C 語言讀取套件，實現與工業級 I/O 裝置的通訊與控制，應用於工廠設備監控場景。",
				},
				tech: ["C", "Industrial IoT"],
				href: "https://github.com/JW-Albert/ICP-DAS_PET-AR400",
			},
		],
	},
	{
		title: { en: "School", zh: "學校專案" },
		projects: [
			{
				name: { en: "IOT-Shadow-Display-UnixFinal", zh: "IOT-Shadow-Display-UnixFinal" },
				desc: {
					en: "Unix course final project. Simulates the desired/reported/delta state-sync of AWS IoT Shadow with an ESP32, forming a complete end-to-end IoT control architecture. Flask + JSON manage device state with no cloud or database, supporting offline/embedded deployment.",
					zh: "Unix 課程期末專案。模擬 AWS IoT Shadow 的 desired / reported / delta 狀態同步機制，搭配 ESP32 實現完整端到端的 IoT 控制架構。後端使用 Flask + JSON 管理裝置狀態，無需雲端或資料庫，支援離線與嵌入式環境。",
				},
				tech: ["Python", "Flask", "ESP32", "Linux"],
				href: "https://github.com/JW-Albert/113-2_FCU_IOT-Shadow-Display-UnixFinal",
			},
		],
	},
	{
		title: { en: "Side Project", zh: "Side Project" },
		projects: [
			{
				name: { en: "daq-mq-bridge", zh: "daq-mq-bridge" },
				desc: {
					en: "Streams multi-channel NI-DAQ or simulated signals through RabbitMQ into Parquet. Publisher confirms, automatic reconnects, and sequence numbers mean a broker restart loses nothing while the buffer has room, and any dropped block shows up as a gap. Integration tests cover broker restarts and buffer overflow; the NI source has not yet been verified on real hardware.",
					zh: "將 NI-DAQ 或模擬的多通道訊號經由 RabbitMQ 存成 Parquet。以 publisher confirms、自動重連與區塊序號確保 buffer 未滿時重啟 broker 不會遺失資料，被丟棄的區塊也會顯示為缺口。整合測試涵蓋 broker 重啟與 buffer 溢位；NI 來源尚未以實機驗證。",
				},
				tech: ["Python", "RabbitMQ", "Parquet", "Docker", "GitHub Actions"],
				href: "https://github.com/JW-Albert/daq-mq-bridge",
			},
			{
				name: { en: "Python (self-study log)", zh: "Python (self-study log)" },
				desc: {
					en: "A systematic record of learning Python language features and libraries — advanced syntax (context managers, enum, __init__), logging (Loguru), numerical computing (NumPy), and web frameworks (Flask, FastAPI).",
					zh: "系統性記錄 Python 語言特性與套件的自主學習歷程，涵蓋進階語法（Context Manager、enum、__init__）、日誌（Loguru）、數值運算（NumPy）與 Web 框架（Flask、FastAPI）。",
				},
				tech: ["Python", "NumPy", "FastAPI"],
				href: "https://github.com/JW-Albert/Python",
			},
			{
				name: { en: "JW-Albert Tech Blog", zh: "JW-Albert Tech Blog" },
				desc: {
					en: "A tech blog I've run since high school. It moved from Hugo to WordPress and is now rebuilt in Astro on Cloudflare Workers, with posts versioned in Git, so there is no server to look after. I post server admin notes, command cheat sheets, and write-ups of things I learn.",
					zh: "高中起自行架設並持續維護的個人技術網站，歷經 Hugo、WordPress，目前以 Astro 重構並部署於 Cloudflare Workers，以 Git 管理內容與版本，免除自架伺服器的維運負擔。網站作為學習輸出平台，發布伺服器管理筆記、指令整理與技術心得文章。",
				},
				tech: ["Astro", "Cloudflare Workers", "Static Site", "Git"],
				href: "https://www.jw-albert.tw",
			},
		],
	},
];
