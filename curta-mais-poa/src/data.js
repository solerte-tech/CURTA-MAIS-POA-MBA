import solo from './assets/perfis/solo.png'
import casal from './assets/perfis/casal.png'
import familia from './assets/perfis/familia.png'
import galera from './assets/perfis/galera.png'
import pet from './assets/perfis/pet.png'
import correria from './assets/perfis/correria.png'
import orla from './assets/temas/orla.png'
import gastro from './assets/temas/gastro.png'
import parques from './assets/temas/parques.png'
import cultura from './assets/temas/cultura.png'
import noite from './assets/temas/noite.png'
import compras from './assets/temas/compras.png'
export const perfis = [
  { id: 'solo', titulo: 'Só eu', img: solo },
  { id: 'casal', titulo: 'A dois', img: casal },
  { id: 'familia', titulo: 'Em família', img: familia },
  { id: 'galera', titulo: 'Com a galera', img: galera },
  { id: 'pet', titulo: 'Com pet', img: pet },
  { id: 'correria', titulo: 'Na correria', img: correria },
]

export const temas = [
  { id: 'orla', titulo: 'Orla e Pôr do Sol', img: orla,
    opcoes: ['Gasômetro na Orla', 'Orla do Guaíba', 'Praia de Ipanema', 'Passeio de barco no Guaíba'] },
  { id: 'gastro', titulo: 'Gastronomia e Cafés', img: gastro,
    opcoes: ['Churrascarias no Quarto Distrito', 'Cafés no Moinhos de Vento', 'Mercado Público', 'Chimarrão na Redenção'] },
  { id: 'parques', titulo: 'Parques e Natureza', img: parques,
    opcoes: ['Parque da Redenção', 'Parque Marinha do Brasil', 'Jardim Botânico', 'Morro do Osso'] },
  { id: 'cultura', titulo: 'Cultura e História', img: cultura,
    opcoes: ['Usina do Gasômetro', 'Casa de Cultura Mario Quintana', 'MARGS', 'Fundação Iberê'] },
  { id: 'noite', titulo: 'Noite e Agito', img: noite,
    opcoes: ['Bares da Cidade Baixa', 'Música ao vivo', 'Bares do Quarto Distrito', 'Rooftops'] },
  { id: 'compras', titulo: 'Compras e Feiras', img: compras,
    opcoes: ['Brique da Redenção', 'Feira Ecológica da José Bonifácio', 'Shopping Iguatemi', 'Mercado Público'] },
]

export const conforto = [
  'Passeios tranquilos', 'Locais com acessibilidade', 'Bancos para descansar',
  'Banheiros por perto', 'Pouca caminhada', 'Transporte fácil',
]
export const MENSAGEM_IDADE = 'Cada passo conta uma história. Porto Alegre espera por você, no seu ritmo, sem pressa e com todo o carinho que você merece.'
