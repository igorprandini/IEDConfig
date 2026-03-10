import React, { useState, useCallback, useRef, useEffect } from 'react';
import { getCurrentWebview } from "@tauri-apps/api/webview"; 
import { open } from "@tauri-apps/plugin-dialog"; 
import { stat } from '@tauri-apps/plugin-fs'; 
import { IPropsDropZone, IPropsFiles } from '@/interface'; // Ajustado para o seu alias
import * as S from './style';
import { MdCheckCircle, MdDelete } from "react-icons/md"
import { IoMdAlert } from "react-icons/io";

const Dropzone: React.FC<IPropsDropZone> = ({ allowedTypes, maxFiles, disabled = false, onFilesSelected }) => {
    const [isDragging, setIsDragging] = useState(false);
    const [selectedFiles, setSelectedFiles] = useState<IPropsFiles[]>([]);
    const unlistenRef = useRef<(() => void) | null>(null);
    const dropAreaRef = useRef<HTMLDivElement>(null);
    
    const isValidFileType = useCallback((filePath: string) => {
        const acceptedExtensions = allowedTypes
            .split(',')
            .map(t => t.trim().toLowerCase())
            .filter(t => t.startsWith('.'));
        
        const parts = filePath.split(/[/\\]/g).pop()?.split('.');
        if (!parts || parts.length === 1) return false;
        
        const fileExtension = '.' + parts.pop()?.toLowerCase();
        return acceptedExtensions.includes(fileExtension);
    }, [allowedTypes]);

    const handleFileDelete = useCallback((pathToDelete: string) => {
        setSelectedFiles(prevFiles => {
            const updatedFiles = prevFiles.filter(file => file.path !== pathToDelete);
            const validFiles = updatedFiles.filter(file => file.isValid);

            setTimeout(() => {
                onFilesSelected(validFiles);
            }, 0);

            return updatedFiles;
        });
    }, [onFilesSelected]);

    const processPaths = useCallback(async (paths: string[]) => {
        const filePromises: Promise<IPropsFiles>[] = paths.map(async (path) => {
            const isValid = isValidFileType(path);
            let fileSize = 0;
            let fileExtension = 'unknown';

            try {
                const stats = await stat(path);
                fileSize = Number(stats.size);
                const fileName = path.split(/[/\\]/g).pop() || path;
                const extensionMatch = fileName.match(/\.([0-9a-z]+)$/i);
                
                if (extensionMatch && extensionMatch[1]) {
                    fileExtension = '.' + extensionMatch[1].toLowerCase();
                }
            } catch (error) {
                console.error(`Falha ao obter tamanho do arquivo: ${path}`, error);
            }

            return {
                name: path.split(/(\\|\/)/g).pop() || path,
                path: path,
                size: fileSize,
                type: fileExtension,
                isValid: isValid,
            };
        });

        const newFiles: IPropsFiles[] = await Promise.all(filePromises);

        setSelectedFiles(prevFiles => {
            const existingPaths = new Set(prevFiles.map(f => f.path));
            const uniqueNewFiles = newFiles.filter(file => !existingPaths.has(file.path));
            const availableSlots = maxFiles - prevFiles.length;

            if (availableSlots <= 0 || uniqueNewFiles.length === 0) return prevFiles;

            const filesToAdd = uniqueNewFiles.slice(0, availableSlots);
            const finalFiles = [...prevFiles, ...filesToAdd];
            const validFiles = finalFiles.filter(file => file.isValid);
            
            setTimeout(() => onFilesSelected(validFiles), 0);
            return finalFiles;
        });
    }, [maxFiles, onFilesSelected, isValidFileType]);

    const handleZoneClick = async () => {
        if (!disabled && selectedFiles.length < maxFiles) {
            try {
                const selected = await open({
                    multiple: maxFiles > 1,
                    filters: [{
                        name: "Arquivos Permitidos",
                        extensions: allowedTypes.split(',').map(ext => ext.trim().replace('.', '')).filter(e => e)
                    }]
                });

                if (selected) {
                    await processPaths(Array.isArray(selected) ? selected : [selected]);
                }
            } catch (error) {
                console.error("Erro ao abrir diálogo:", error);
            }
        }
    };
    
    const isPointInsideDropArea = useCallback((x: number, y: number): boolean => {
        if (!dropAreaRef.current) return false;
        const rect = dropAreaRef.current.getBoundingClientRect();
        return (x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom);
    }, []);

    useEffect(() => {
        if (!disabled) {
            let isCancelled = false;
            const setupTauriListener = async () => {
                try {
                    const webview = getCurrentWebview();
                    unlistenRef.current = await webview.onDragDropEvent((event) => {
                        if (isCancelled) return;
                        const payload = event.payload;

                        if (payload.type === 'over') {
                            setIsDragging(isPointInsideDropArea(payload.position.x, payload.position.y));
                        } else if (payload.type === 'leave') {
                            setIsDragging(false);
                        } else if (payload.type === 'drop') {
                            setIsDragging(false);
                            if (isPointInsideDropArea(payload.position.x, payload.position.y) && payload.paths?.length > 0) {
                                processPaths(payload.paths); 
                            }
                        }
                    });
                } catch (error) {
                    console.error("Erro listener Tauri:", error);
                }
            };
            setupTauriListener();
            return () => {
                isCancelled = true;
                if (unlistenRef.current) { unlistenRef.current(); unlistenRef.current = null; }
            };
        }
    }, [processPaths, isPointInsideDropArea, disabled]);

    const formatFileSize = useCallback((bytes: number): string => {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
        let i = Math.min(Math.floor(Math.log(bytes) / Math.log(k)), sizes.length - 1);
        const rawValue = bytes / Math.pow(k, i);
        const formattedValue = parseFloat(rawValue.toFixed(2));
        return formattedValue.toLocaleString('pt-BR') + ' ' + sizes[i];
    }, []);

    useEffect(() => {
        if (disabled && selectedFiles.length >= 1) {
            setSelectedFiles([]);
            onFilesSelected([]);
        }
    }, [disabled, onFilesSelected]);

    const dropText = disabled ? 'Desabilitado para selecionar.' : isDragging ? 
        (selectedFiles.length < maxFiles ? 'Solte aqui para carregar...' : 'Limite atingido.')
        : 'Clique ou arraste para selecionar.';

    return (
        <S.Container>
            <S.DetailsArea>
                <span>{allowedTypes.split(",").length > 1 ? "Permitidos" :"Permitido"}: <strong>{allowedTypes}</strong></span>
                <span>Selecionados: <strong>{selectedFiles.length}/{disabled ? 0 : maxFiles}</strong></span>
            </S.DetailsArea>
            <S.FileListContainer>
                {selectedFiles.length > 0 && (
                    <>
                        <S.HeaderFileList>
                            <S.ParamItemFileList $size='50px' $align='center'><span>Status</span></S.ParamItemFileList>
                            <S.ParamItemFileList $size='calc(100% - 170px)' $align='center'><span>Arquivo</span></S.ParamItemFileList>
                            <S.ParamItemFileList $size='60px' $align='center'><span>Tamanho</span></S.ParamItemFileList>
                            <S.ParamItemFileList $size='60px' $align='center'><span>Remover</span></S.ParamItemFileList>
                        </S.HeaderFileList>
                        <ul>
                            {selectedFiles.map((file, index) => (
                                <S.LineFileList key={file.path || index}>
                                    <S.ParamItemFileList $size='50px' $align='center'>
                                        <S.IconArea $type={file.isValid ? 'ok' : 'nok'} title={file.isValid ? 'Arquivo válido' : 'Arquivo inválido'}>
                                            {file.isValid ? <MdCheckCircle /> : <IoMdAlert />}
                                        </S.IconArea>
                                    </S.ParamItemFileList>
                                    <S.ParamItemFileList $size='calc(100% - 170px)' $align='center'>
                                        <span>{file.name}</span>
                                    </S.ParamItemFileList>
                                    <S.ParamItemFileList $size='60px' $align='center'>
                                        <span>{formatFileSize(file.size)}</span>
                                    </S.ParamItemFileList>
                                    <S.ParamItemFileList $size='60px' $align='center'>
                                        <S.IconArea $type='nok' title='Remover' onClick={(e) => { e.stopPropagation(); handleFileDelete(file.path); }}>
                                            <MdDelete />
                                        </S.IconArea>
                                    </S.ParamItemFileList>
                                </S.LineFileList>
                            ))}
                        </ul>
                    </>
                )}
            </S.FileListContainer>
            {selectedFiles.length < maxFiles && ( 
                <S.DropArea ref={dropAreaRef} $isDragging={isDragging} $isDisabled={disabled} onClick={handleZoneClick} onDragOver={(e) => e.preventDefault()} onDragLeave={(e) => e.preventDefault()} onDrop={(e) => e.preventDefault()}>
                    <S.DropzoneText>{dropText}</S.DropzoneText>
                </S.DropArea>
            )}
        </S.Container>
    );
};

export default Dropzone;