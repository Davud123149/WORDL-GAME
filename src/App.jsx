import { useState } from 'react'
import './App.css'
import { Flex , Box , Button , Text } from '@chakra-ui/react'
import { words } from './words'

function App() {
  const [targetWord] = useState(() =>
    words[Math.floor(Math.random()*words.length)]
  )
  const [grid, setGrid] = useState(Array(5).fill(null).map(()=>Array(5).fill("")))
  const [row, setRow] = useState(0)
  const [col, setCol] = useState(0)
  const [msg, setMsg] = useState("")
  const [win, setWin] = useState(false)

  const handleLetterClick = (letter) => {
    if (win || msg) return
    if (row < 5 && col < 5) {
      const g = grid.map(r=>[...r])
      g[row][col] = letter
      setGrid(g)
      setCol(col + 1)
    }
  }

  const handleDelete = () => {
    if (win || msg) return
    if (col > 0) {
      const g = grid.map(r=>[...r])
      g[row][col-1] = ""
      setGrid(g)
      setCol(col-1)
    }
  }

  const handleEnter = () => {
    if (win || msg) return
    if (col === 5) {
      const word = grid[row].join("")
      if (!words.includes(word)) {
        setMsg("Bu söz lüğətdə yoxdur")
        setTimeout(()=>setMsg(""),1500)
        return
      }
      if (word === targetWord) {
        setWin(true)
        setMsg("Oyunu qazandınız!")
        return
      }
      setRow(row + 1)
      setCol(0)
    }
  }

  const cellColor = (r,c) => {
    const l = grid[r][c]
    if (r < row) {
      if (targetWord[c] === l) return "green.400"
      if (targetWord.includes(l)) return "yellow.400"
      return "red.400"
    }
    return "transparent"
  }

  return (
    <Flex alignItems='center' direction='column' gap='15px'>
      {msg && <Text fontSize='xl' fontWeight='bold' color={win?'green.500':'red.500'}>{msg}</Text>}

      {[0,1,2,3,4].map(r=>(
        <Flex key={r}>
          {grid[r].map((cell,i)=>(
            <Box key={i} w='65px' h='65px' border='1px solid gray'
              backgroundColor={cellColor(r,i)}
              display='flex' alignItems='center' justifyContent='center'
              fontSize='24px' fontWeight='bold'>{cell}</Box>
          ))}
        </Flex>
      ))}

      <Flex>
        <Button color='white' onClick={()=>handleLetterClick("Q")}>Q</Button>
        <Button color='white' onClick={()=>handleLetterClick("W")}>W</Button>
        <Button color='white' onClick={()=>handleLetterClick("E")}>E</Button>
        <Button color='white' onClick={()=>handleLetterClick("R")}>R</Button>
        <Button color='white' onClick={()=>handleLetterClick("T")}>T</Button>
        <Button color='white' onClick={()=>handleLetterClick("Y")}>Y</Button>
        <Button color='white' onClick={()=>handleLetterClick("U")}>U</Button>
        <Button color='white' onClick={()=>handleLetterClick("I")}>I</Button>
        <Button color='white' onClick={()=>handleLetterClick("O")}>O</Button>
        <Button color='white' onClick={()=>handleLetterClick("P")}>P</Button>
      </Flex>
      <Flex>
        <Button color='white' onClick={()=>handleLetterClick("A")}>A</Button>
        <Button color='white' onClick={()=>handleLetterClick("S")}>S</Button>
        <Button color='white' onClick={()=>handleLetterClick("D")}>D</Button>
        <Button color='white' onClick={()=>handleLetterClick("F")}>F</Button>
        <Button color='white' onClick={()=>handleLetterClick("G")}>G</Button>
        <Button color='white' onClick={()=>handleLetterClick("H")}>H</Button>
        <Button color='white' onClick={()=>handleLetterClick("J")}>J</Button>
        <Button color='white' onClick={()=>handleLetterClick("K")}>K</Button>
        <Button color='white' onClick={()=>handleLetterClick("L")}>L</Button>
      </Flex>
      <Flex>
        <Button color='white' onClick={handleDelete}>Delete</Button>
        <Button color='white' onClick={()=>handleLetterClick("Z")}>Z</Button>
        <Button color='white' onClick={()=>handleLetterClick("X")}>X</Button>
        <Button color='white' onClick={()=>handleLetterClick("C")}>C</Button>
        <Button color='white' onClick={()=>handleLetterClick("V")}>V</Button>
        <Button color='white' onClick={()=>handleLetterClick("B")}>B</Button>
        <Button color='white' onClick={()=>handleLetterClick("N")}>N</Button>
        <Button color='white' onClick={()=>handleLetterClick("M")}>M</Button>
        <Button color='white' onClick={handleEnter}>Enter</Button>
      </Flex>
    </Flex>
  )
}

export default App
