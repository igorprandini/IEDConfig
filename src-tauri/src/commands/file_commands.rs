use std::path::Path;
use tauri::{AppHandle, State};
use std::sync::Mutex;
use crate::services::watcher_service;

// Estrutura para manter o watcher vivo na memória do Tauri
pub struct WatcherState(pub Mutex<Option<notify::RecommendedWatcher>>);

#[tauri::command]
pub fn check_file_exists(path: String) -> bool {
    let p = Path::new(&path);
    // Verifica se o caminho existe e se é um arquivo (não diretório)
    p.exists() && p.is_file()
}

#[tauri::command]
pub async fn unwatch_file(state: State<'_, WatcherState>) -> Result<(), String> {
    let mut watcher_lock = state.0.lock().unwrap();
    // Ao definir como None, o watcher anterior é derrubado (Drop) automaticamente
    *watcher_lock = None; 
    Ok(())
}

#[tauri::command]
pub async fn watch_file(app_handle: AppHandle, state: State<'_, WatcherState>, path: String) -> Result<(), String> {
    // Garante que não existam múltiplos watchers ativos
    let mut watcher_lock = state.0.lock().unwrap();
    
    let watcher = watcher_service::start_watcher(app_handle, path)
        .map_err(|e| e.to_string())?;
    
    *watcher_lock = Some(watcher);
    Ok(())
}