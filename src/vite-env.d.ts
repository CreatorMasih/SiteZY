/// <reference types="vite/client" />

interface ImportMetaEnv {
	readonly VITE_GITHUB_USERNAME?: string;
	readonly VITE_GITHUB_PROJECT_LIMIT?: string;
	readonly VITE_WEB3FORMS_ACCESS_KEY?: string;
	readonly VITE_CONTACT_PRIMARY_EMAIL?: string;
	readonly VITE_CONTACT_SECONDARY_EMAIL?: string;
	readonly VITE_CONTACT_PRIMARY_PHONE?: string;
	readonly VITE_CONTACT_SECONDARY_PHONE?: string;
}

interface ImportMeta {
	readonly env: ImportMetaEnv;
}
