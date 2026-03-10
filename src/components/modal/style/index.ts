import styled from 'styled-components';

export const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: ${props => props.theme.palette.more.backdrop};
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 2000;
  backdrop-filter: blur(4px);
  transition: 0.5s all ease-in-out;
`;

export const ModalContent = styled.div`
  background: ${props => props.theme.palette.background.secundary};
  padding: 2.5rem;
  border-radius: 15px;
  width: 100%;
  max-width: 550px;
  border: 1px solid ${props => props.theme.palette.more.brand};
  box-shadow: 0 25px 50px rgba(0,0,0,0.5);
  display: flex;
  flex-direction: column;
  transition: 0.5s all ease-in-out;
`;

export const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  transition: 0.5s all ease-in-out;

  h3 {
    margin: 0;
    display: flex;
    align-items: center;
    gap: 0.8rem;
    font-size: 1.6rem;
    color: ${props => props.theme.palette.color.primary};
    transition: 0.5s all ease-in-out;
  }

  .close-btn {
    background: transparent;
    border: none;
    color: ${props => props.theme.palette.color.tertiary};
    cursor: pointer;
    transition: 0.5s all ease-in-out;
    
    &:hover { 
      transition: 0.2s all ease;
      color: ${props => props.theme.palette.more.error}; 
    }
  }
`;

export const ModalBody = styled.div`
  transition: 0.5s all ease-in-out;

  .input-group {
    margin-bottom: 1.5rem;
    label { 
      display: block; 
      margin-bottom: 0.6rem; 
      color: ${props => props.theme.palette.color.secundary};
      transition: 0.5s all ease-in-out;
    }
    input { 
      width: 100%; 
      padding: 1rem; 
      border-radius: 8px; 
      border: 1px solid ${props => props.theme.palette.background.tertiary}; 
      background: ${props => props.theme.palette.background.primary}; 
      color: ${props => props.theme.palette.color.primary};
      font-size: 1.2rem;
      transition: 0.5s all ease-in-out;
      
      &:focus { 
        transition: 0.2s all ease;
        border-color: ${props => props.theme.palette.more.brand}; 
        outline: none; 
      }
    }
  }
`;

export const ModalActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 1.2rem;
  margin-top: 2.5rem;
  transition: 0.5s all ease-in-out;
`;