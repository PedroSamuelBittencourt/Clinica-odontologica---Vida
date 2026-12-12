// Depoimentos públicos. Mantenha o texto EXATAMENTE como na fonte (não reescrever).
// Para adicionar novos: inclua um objeto abaixo (somente com autorização e fonte verificável).
// `url` e `date` são opcionais: só preencha se existirem na fonte original.
export interface Review {
  id: string
  author: string // como a fonte exibe (inicial), nunca nome completo inventado
  rating: 1 | 2 | 3 | 4 | 5
  text: string
  source: string // origem real da avaliação
  url?: string
  date?: string
}

export const reviews: Review[] = [
  { id: 'r1', author: 'C.', rating: 5, text: 'Fui muito bem recebido desde a chegada a recepção.', source: 'DentalClinics.care' },
  { id: 'r2', author: 'R.', rating: 5, text: 'Atendimento personalizado ... Pessoal muito prestativo.', source: 'DentalClinics.care' },
  { id: 'r3', author: 'j.', rating: 5, text: 'Adorei o atendimento.', source: 'DentalClinics.care' },
]
