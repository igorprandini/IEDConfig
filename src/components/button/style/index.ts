import styled from 'styled-components';

export const StyledButton = styled.button<{ $secondary?: boolean }>`
  /* Transição suave para troca de tema */
  transition: 0.5s all ease-in-out;
  
  background: ${props => props.$secondary ? 'transparent' : props.theme.palette.more.brand};
  border: 2px solid ${props => props.theme.palette.more.brand};
  color: ${props => props.$secondary ? props.theme.palette.color.primary : '#fff'};
  padding: 12px 24px; 
  border-radius: 8px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  font-weight: 800;
  font-size: 1.25rem; 
  white-space: nowrap;

  &:hover:not(:disabled) { 
    /* Transição rápida para feedback de interação */
    transition: 0.2s all ease;
    filter: brightness(1.1);
    transform: translateY(-2px);
    background: ${props => props.$secondary ? props.theme.palette.background.tertiary : props.theme.palette.more.brand};
  }

  &:disabled {
    opacity: 0.3;
    cursor: not-allowed;
    filter: grayscale(0.8);
  }
`;