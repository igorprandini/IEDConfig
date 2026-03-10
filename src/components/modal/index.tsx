import React from 'react';
import { MdClose } from 'react-icons/md';
import * as S from './style';

interface ModalProps {
  isOpen: boolean;
  title: string;
  icon?: React.ReactNode;
  onClose: () => void;
  children: React.ReactNode;
  actions?: React.ReactNode;
}

export function Modal({ isOpen, title, icon, onClose, children, actions }: ModalProps) {
  if (!isOpen) return null;

  return (
    <S.ModalOverlay onClick={onClose}>
      <S.ModalContent onClick={(e) => e.stopPropagation()}>
        <S.ModalHeader>
          <h3>
            {icon && icon}
            {title}
          </h3>
          <button className="close-btn" onClick={onClose}>
            <MdClose size={24} />
          </button>
        </S.ModalHeader>

        <S.ModalBody>
          {children}
        </S.ModalBody>

        {actions && (
          <S.ModalActions>
            {actions}
          </S.ModalActions>
        )}
      </S.ModalContent>
    </S.ModalOverlay>
  );
}