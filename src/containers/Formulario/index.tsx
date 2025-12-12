import { FormEvent, useState } from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'

import * as S from './styles'
import * as enums from '../../utils/enums/Contato'
import { cadastrar } from '../../store/reducers/contatos'

const Formulario = () => {
  const dispatch = useDispatch()
  const navegate = useNavigate()

  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [fone, setFone] = useState('')
  const [prioridade, setPrioridade] = useState(enums.Prioridade.NORMAL)

  const cadastrarContato = (evento: FormEvent) => {
    evento.preventDefault()

    dispatch(
      cadastrar({
        prioridade,
        nome,
        email,
        fone
      })
    )
    navegate('/')
  }

  return (
    <S.Container>
      <S.Novo>Novo Contato</S.Novo>
      <S.Form onSubmit={cadastrarContato}>
        <S.Dados htmlFor="nome">Nome: </S.Dados>
        <S.Campo
          value={nome}
          onChange={(evento) => setNome(evento.target.value)}
          type="text"
        />
        <S.Dados htmlFor="email">E-mail: </S.Dados>
        <S.Campo
          value={email}
          onChange={(evento) => setEmail(evento.target.value)}
          type="text"
        />
        <S.Dados htmlFor="telefone">Telefone:</S.Dados>
        <S.Campo
          value={fone}
          onChange={(evento) => setFone(evento.target.value)}
          type="number"
        />
        <S.Opcoes>
          <p>Classificação</p>
          {Object.values(enums.Prioridade).map((prioridade) => (
            <S.Opcao key={prioridade}>
              <input
                value={prioridade}
                name="prioridade"
                type="radio"
                onChange={(evento) =>
                  setPrioridade(evento.target.value as enums.Prioridade)
                }
                id={prioridade}
                defaultChecked={prioridade === enums.Prioridade.NORMAL}
              />
              <label htmlFor={prioridade}>{prioridade}</label>
            </S.Opcao>
          ))}
        </S.Opcoes>
        <S.Cadastrar type="submit">Cadastrar</S.Cadastrar>
      </S.Form>
    </S.Container>
  )
}

export default Formulario
