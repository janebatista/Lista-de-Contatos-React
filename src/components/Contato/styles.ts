import styled from 'styled-components'
import variaveis from '../../styles/variaveis'

import * as enums from '../../utils/enums/Contato'

type TagProps = {
  prioridade?: enums.Prioridade
}

function retornaCorDeFundo(props: TagProps): string {
  if ('prioridade' in props && props.prioridade) {
    if (props.prioridade === enums.Prioridade.FAVORITO) {
      return variaveis.amarelo
    }
    if (props.prioridade === enums.Prioridade.NORMAL) {
      return variaveis.cinza
    }
  }
  return '#ffffff'
}

export const Card = styled.div`
  background-color: #fcfcfc;
  box-shadow: 0px 4px 4px rgba(0, 0, 0, 0.25);
  padding: 16px;
  margin-bottom: 32px;
  border-radius: 16px;
  display: flex;
  display: block;
`

export const Div = styled.div`
  display: flex;
  justify-content: center;
  flex-direction: column;
  padding: 2px;
`

export const Tag = styled.span<TagProps>`
  padding: 4px 8px;
  color: #fff;
  font-weight: bold;
  font-size: 10px;
  background-color: ${(props) => retornaCorDeFundo(props)};
  border-radius: 8px;
  align-self: flex-end;
`

export const Dados = styled.label`
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 16px;
  color: #494949ff;

  input {
    color: #1d1d1dff;
    font-size: 18px;
    margin-left: 4px;
    border: none;
    outline: none;
    width: 300px;

    &:focus {
      border-bottom: 2px solid ${variaveis.amarelo};
  }
`

export const Descricao = styled.p`
  color: #8b8b8b;
  font-size: 14px;
  line-height: 24px;
  width: 100%;
  margin-bottom: 16px;
  margin-top: 16px;
  display: block;
`

export const BarraAcoes = styled.div`
  padding-top: 16px;
  display: inline-block;
`

export const Botao = styled.button`
  background-color: #2f3640;
  font-weight: bold;
  font-size: 12px;
  color: #fff;
  padding: 8px 12px;
  border: none;
  border-radius: 8px;
  margin-right: 8px;
  cursor: pointer;
`
export const BotaoSalvar = styled(Botao)`
  background-color: ${variaveis.verde};
`

export const BotaoCancelar = styled(Botao)`
  background-color: ${variaveis.vermelho};
`
