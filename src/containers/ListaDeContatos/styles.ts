import styled from 'styled-components'
import variaveis from '../../styles/variaveis'

export const Container = styled.main`
  padding: 0 40px;
  height: 100vh;
  overflow-y: scroll;
`

export const Titulo = styled.h1`
  margin-top: 32px;
  color: ${variaveis.azul};
  font-size: 40px;
`

export const Resultado = styled.p`
  display: block;
  margin-top: 20px;
  font-size: 16px;
  font-weight: 500;
  color: #5e5e5eff;
  margin-bottom: 8px;
`
