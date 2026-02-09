import React, { useState } from 'react'

const GameBoard = ({onSelectSquare , board}) => {

   
    
    // const [gameBoard, setGameBoard] = useState(initialGameBoard);
    // const handleSelectsquare =(rowIndex, colIndex)=>{
    //     setGameBoard((prevGameDoard)=>{
    //         const updatedBoard = [...prevGameDoard.map(innerArray =>[...innerArray])];
    //         updatedBoard[rowIndex][colIndex]=activeplayerSymbol;
    //         return updatedBoard;
    //     });
    //     onSelectSquare();
    // }
  return (
    <ol id='game-board'>
        {board .map((row,rowIndex)=>(
            <li key={rowIndex}>
                <ol>
                    {row.map((playerSybol, colIndex)=>(
                        <li key={colIndex}>
                            {/* <button onClick={()=> handleSelectsquare(rowIndex , colIndex)}>{playerSybol}</button> */}
                            <button onClick={()=>onSelectSquare(rowIndex , colIndex)} >{playerSybol}</button>
                        </li>
                    ))}
                </ol>
            </li>
        ))}

    </ol>
  )
}

export default GameBoard