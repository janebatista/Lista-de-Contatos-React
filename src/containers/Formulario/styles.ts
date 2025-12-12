import styled from 'styled-components'
import variaveis from '../../styles/variaveis'

export const Container = styled.main`
  padding: 0 40px;
  height: 100vh;
  overflow-y: scroll;
`

export const Novo = styled.h2`
  margin-top: 32px;
  margin-bottom: 16px;
  color: ${variaveis.verde};
`

export const Form = styled.form`
  max-width: 560px;
  width: 100%;
  display: flex;
  flex-direction: column;
`

export const Dados = styled.label`
  font-weight: 500;
  margin-top: 16px;
  margin-bottom: 8px;
`

export const Campo = styled.input`
  padding: 8px;
  backgroud-color: #fff;
  border-radius: 8px;
  color: #666666;
  border-color: #666666;
  width: 100%;
`

export const Opcoes = styled.div`
  margin-bottom: 32px;
  font-size: 14px;
  color: #666666;

  p {
    margin-top: 20px;
    margin-bottom: 8px;
    font-weight: 500;
  }

  label {
    margin-right: 16px;
    margin-left: 4px;
  }
`

export const Cadastrar = styled.button`
  background-color: ${variaveis.verde};
  font-weight: bold;
  font-size: 12px;
  color: #fff;
  padding: 8px 12px;
  border: none;
  border-radius: 8px;
  margin-right: 8px;
  cursor: pointer;
  max-width: 280px;
`

export const Opcao = styled.div`
  display: inline;
  text-transform: capitalize;
`
