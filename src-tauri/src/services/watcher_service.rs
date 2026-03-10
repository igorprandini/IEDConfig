use notify::{RecursiveMode, Result, Watcher};
use std::path::Path;
use tauri::{AppHandle, Emitter};

pub fn start_watcher(
    app_handle: AppHandle,
    path_str: String,
) -> Result<notify::RecommendedWatcher> {
    let path_to_watch = path_str.clone();

    // O watcher executa em uma thread separada gerenciada pela lib notify
    let mut watcher = notify::recommended_watcher(move |res: Result<notify::Event>| {
        match res {
            Ok(_) => {
                // Sempre que houver uma alteração (delete, rename, write),
                // checamos a existência e emitimos o evento para o frontend
                let exists = Path::new(&path_to_watch).exists();
                let _ = app_handle.emit("file-integrity-change", exists);
            }
            Err(e) => println!("Watcher error: {:?}", e),
        }
    })?;

    watcher.watch(Path::new(&path_str), RecursiveMode::NonRecursive)?;

    Ok(watcher)
}
