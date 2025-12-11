import * as enums from '../utils/enums/Contato'

class Contato {
  prioridade: enums.Prioridade
  nome: string
  email: string
  fone: string
  id: number

  constructor(
    prioridade: enums.Prioridade,
    nome: string,
    email: string,
    fone: string,
    id: number
  ) {
    this.prioridade = prioridade
    this.nome = nome
    this.email = email
    this.fone = fone
    this.id = id
  }
}

export default Contato
