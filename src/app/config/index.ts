import { getVersion } from "@tauri-apps/api/app";
import { getCurrentWindow } from "@tauri-apps/api/window";
import { IPropsAppConfig } from "@/interface";

export async function AppConfig(): Promise<IPropsAppConfig> {
    const currentWindow = getCurrentWindow()
    const appName = await currentWindow.title();
    const appVersion = await getVersion();

    return {
        system: {
            appName: appName,
            appDescription: 'Configurador de IED',
            appVersion: appVersion,
            store: {
                file: 'app_data_store.dat',
                keys: {
                    theme: 'currentTheme',
                    iedData: 'currentIED',
                },
            },
        },
        company: {
            name: 'PSI Energy',
            description: 'Process Soluções Inteligentes',
        },
    };
}