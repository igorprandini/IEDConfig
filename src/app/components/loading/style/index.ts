import styled, { keyframes } from 'styled-components';

const bounce = keyframes`
  0%, 80%, 100% {
    transform: scale(0);
  }
  40% {
    transform: scale(1.0);
  }
`;

export const Container = styled.div`
  width: 100%;
  height: 100%;
  background-color: trasparent;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  z-index: 800;
  margin: 10px 0;
`;

export const Spinner = styled.div`
  display: flex;
  justify-content: center;
  margin-bottom: 10px;
`;

export const Dot = styled.div<{ $dot_color?: string | null }>`
  width: 5px;
  height: 5px;
  margin: 0 5px;
  background-color: ${props => !props.$dot_color ? props.theme.palette.more.app : props.$dot_color};
  border-radius: 50%;

  animation: ${bounce} 1.4s infinite ease-in-out both;

  &:nth-child(1) {
    animation-delay: -0.32s;
  }

  &:nth-child(2) {
    animation-delay: -0.16s;
  }
`;

export const Message = styled.p<{ $txt_color?: string | null }>`
  color: ${props => !props.$txt_color ? props.theme.palette.color.primary : props.$txt_color};
  font-size: 1rem;
`;