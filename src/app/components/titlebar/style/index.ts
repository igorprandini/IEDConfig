import styled from 'styled-components'

interface IActionButton {
    $active?: boolean;
}

const ImgIcon = '/assets/logo.svg'

export const Icon = styled.div`
    width: 45px;
    height: 35px;
    margin: 2px 8px 0 0;
    background: url(${ImgIcon});
    background-repeat: no-repeat;
    background-position: center center;
    background-size: 85%; 
    transition: 0.5s all ease-in-out;
`

export const Container = styled.div`
    position: absolute;
    top: 0;
    width: 100%;
    height: 35px;
    background: ${props => props.theme.palette.background.secundary};
    border-bottom: 1px solid ${props => props.theme.palette.background.tertiary};
    -webkit-app-region: drag;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    padding-left: 5px;
    z-index: 1000;
    transition: 0.5s all ease-in-out;
`

export const Content = styled.div`
    position: relative;
    height: 100%;
    display: flex;
    flex-direction: row;
    justify-content: start;
    align-items: center;
    padding-left: 5px;
    z-index: 1000;

    strong {
        font-size: 1.5rem;
        font-weight: 700;
        color: ${props => props.theme.palette.color.primary};
        padding: 3px 0 0 5px;
        letter-spacing: 0.15rem;
        transition: 0.5s all ease-in-out;
    }
`

export const WindowActions = styled.div`
    position: relative;
    height: 100%;
    display: flex;
    align-items: center;
    right: 0px;
    transition: 0.5s all ease-in-out;

    button:last-child {
        &:hover {
            background: ${props => props.theme.palette.more.error};
            color: ${props => props.theme.palette.color.tertiary};
        }
    }
`

export const Divider = styled.div`
    width: 1px;
    height: 25px;
    border-left: 1px solid ${props => props.theme.palette.background.tertiary};
    transition: 0.5s all ease-in-out;
`

export const ActionButton = styled.button<IActionButton>`
    width: 40px;
    height: 35px;
    background: transparent;
    -webkit-app-region: no-drag;
    border: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    color: ${props => props.$active ? props.theme.palette.more.app : props.theme.palette.color.primary};
    transition: 0.5s all ease-in-out;
    cursor: default;

    &:hover {
        background: ${props => !props.disabled ? props.theme.palette.background.tertiary : props.$active ? "transparent" : "transparent"};
        color: ${props => !props.disabled ? props.theme.palette.color.tertiary : props.$active ? props.theme.palette.more.app : props.theme.palette.color.primary};
    }

    &:focus {
        outline: 0;
    }
    
    svg {
        font-size: 1.7rem;
    }
`