import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'

import * as S from './styles'

import { remover, editar } from '../../store/reducers/contatos'
import ContatoClass from '../../models/Contato'

type Props = ContatoClass

const Contato = ({
  prioridade,
  nome: nomeOriginal,
  email: emailOriginal,
  fone: foneOriginal,
  id
}: Props) => {
  const dispatch = useDispatch()
  const [estaEditando, setEstaEditando] = useState(false)
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [fone, setFone] = useState('')

  useEffect(() => {
    if (nomeOriginal.length > 0) {
      setNome(nomeOriginal)
    }
  }, [nomeOriginal])

  useEffect(() => {
    if (emailOriginal.length > 0) {
      setEmail(emailOriginal)
    }
  }, [emailOriginal])

  useEffect(() => {
    if (foneOriginal.length > 0) {
      setFone(foneOriginal)
    }
  }, [foneOriginal])

  function cancelarEdicao() {
    setEstaEditando(false)
    setNome(nomeOriginal)
    setEmail(emailOriginal)
    setFone(foneOriginal)
  }

  return (
    <S.Card>
      <S.Div>
        <S.Tag prioridade={prioridade}>{prioridade}</S.Tag>
        <S.Dados>
          Nome:{' '}
          <input
            disabled={!estaEditando}
            value={nome}
            onChange={(evento) => setNome(evento.target.value)}
          />
        </S.Dados>
        <S.Dados>
          E-mail:{' '}
          <input
            disabled={!estaEditando}
            value={email}
            onChange={(evento) => setEmail(evento.target.value)}
          />
        </S.Dados>
        <S.Dados>
          Telefone:{' '}
          <input
            disabled={!estaEditando}
            value={fone}
            onChange={(evento) => setFone(evento.target.value)}
          />
        </S.Dados>
      </S.Div>
      <S.BarraAcoes>
        {estaEditando ? (
          <>
            <S.BotaoSalvar
              onClick={() => {
                dispatch(
                  editar({
                    prioridade,
                    nome,
                    email,
                    fone,
                    id
                  })
                )
                setEstaEditando(false)
              }}
            >
              Salvar
            </S.BotaoSalvar>
            <S.BotaoCancelar onClick={cancelarEdicao}>Cancelar</S.BotaoCancelar>
          </>
        ) : (
          <>
            <S.Botao onClick={() => setEstaEditando(true)}>Editar</S.Botao>
            <S.BotaoCancelar onClick={() => dispatch(remover(id))}>
              Excluir
            </S.BotaoCancelar>
          </>
        )}
      </S.BarraAcoes>
    </S.Card>
  )
}

export default Contato
