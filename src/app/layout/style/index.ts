import styled from 'styled-components'

export const Container = styled.div`
	position: relative;
	width: 100vw;
	height: 100vh;
	display: flex;
	flex-direction: column;
	justify-content: start;
`

export const Content = styled.div`
	position: relative;
	width: 100%;
	height: calc(100vh - 56px);
	margin: 36px 0 21px 0;
	overflow: hidden;
	display: flex;
	flex-direction: row;
`

export const Viewer = styled.div`
	position: relative;
	width: 100%;
	height: 100%;
	user-select: none;
	overflow: auto;
	display: flex;
	flex-direction: column;
	justify-content: start;
	align-items: start;
	padding: 20px;
`
