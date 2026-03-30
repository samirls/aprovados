import './App.css'
import { Image, Box } from '@chakra-ui/react'
import dados from "./data/PCES.json"
import ListaTurmas from './components/ListaTurmas'
import BuscaCandidatos from './components/BuscaCandidatos'

function App() {


  return (
    <>
    <Box display="flex" justifyContent="center">
      <Image alt="logo" src="Policia-Civil.jpg" w="30%" h="auto" />
    </Box>
      <Box display="flex" justifyContent="center" pb={0} fontSize={30}>
        Aprovados Na Polícia Civil do <Box pl={2} color="blue.300">E</Box><Box color="pink.300">S</Box>
      </Box>
      <Box display="flex" justifyContent="center" pb={5} fontSize={25}>
        Concurso 2025 - Banca IBADE
      </Box>
      <Box display="flex" justifyContent="center" pb={5} fontSize={15}>
        Esta é uma estimativa de classificação conforme dados públicos obtidos em editais. 
      </Box>
      <Box>
        <BuscaCandidatos data={dados} />
        <ListaTurmas data={dados} />
      </Box>
    </>
  )
}

export default App
