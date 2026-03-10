import styled from 'styled-components'

export const Info = styled.div`
    padding: 0 10px;
    display: flex;
    flex-direction: row;
    justify-content: start;
    align-items: center;
    transition: 0.5s all ease-in-out;

    span {
        font-size: 1.1rem;
        font-weight: 600;
        color: ${props => props.theme.palette.color.primary};
        user-select: none;
        transition: 0.5s all ease-in-out;
    }
`;

export const AreaInfo = styled.div`
    display: flex;
    flex-direction: row;
    justify-content: start;
    align-items: center;
    transition: 0.5s all ease-in-out;

    ${Info}:nth-child(1) {
        border-right: 1px solid ${props => props.theme.palette.background.tertiary};
    }
`;

export const Container = styled.div`
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 20px;
    background: ${props => props.theme.palette.background.secundary};
    border-top: 1px solid ${props => props.theme.palette.background.tertiary};
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    z-index: 1000;
    transition: 0.5s all ease-in-out;

    ${AreaInfo}:nth-child(2) {
        border-left: 1px solid ${props => props.theme.palette.background.tertiary};
    }
`;