// Declaração dos módulos da aplicação baseada em pastas
mod commands;
mod models;
mod services;

use commands::file_commands::{check_file_exists, unwatch_file, watch_file, WatcherState};
use commands::teax_commands::import_teax;
use std::sync::Mutex;

// Função de entrada que configura e inicia o ciclo de vida do Tauri
#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        // Registra o estado global do Watcher para que os comandos possam acessá-lo
        .manage(WatcherState(Mutex::new(None)))
        // Plugin para persistência de dados (Store) em formato JSON
        .plugin(tauri_plugin_store::Builder::new().build())
        // Plugin para abrir caixas de diálogo nativas do sistema operacional
        .plugin(tauri_plugin_dialog::init())
        // Plugin para operações de sistema de arquivos (leitura/escrita)
        .plugin(tauri_plugin_fs::init())
        // Plugin para abrir URLs ou arquivos no aplicativo padrão do sistema
        .plugin(tauri_plugin_opener::init())
        // Registra os comandos Rust que ficarão disponíveis para o Frontend via 'invoke'
        .invoke_handler(tauri::generate_handler![
            import_teax,
            check_file_exists,
            watch_file,
            unwatch_file
        ])
        // Inicia a execução do contexto do Tauri
        .run(tauri::generate_context!())
        // Mensagem de erro caso a aplicação falhe ao iniciar
        .expect("error while running tauri application");
}
