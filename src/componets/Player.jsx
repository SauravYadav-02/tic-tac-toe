import React, { useState } from 'react';

const Player = ({ name, symbol ,isActive , onChangeName}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [playerName, setPlayerName] = useState(name)


    const handleChange = (e) =>{
        setPlayerName(e.target.value);
    }

  function handleEditClick() {
    setIsEditing((editing)=> !editing );
    if(isEditing){
      onChangeName(symbol,playerName)
    }
    
  }

  let editname = <span>{playerName}</span>;
//   let btnCaption ='Edit'

  if (isEditing) {
    editname = <input type="text" required value={playerName} onChange={handleChange}/>;
    // btnCaption = 'Save'
  }

  return (
    <li className={isActive ? 'active:bg-amber-400':undefined}>
      <span className="player">
        <span id="player-name">{editname}</span>
        <span id="player-symbol">{symbol}</span>
      </span>
      <button onClick={handleEditClick}>{isEditing ? 'Save' : 'Edit'}</button>
    </li>
  );
};

export default Player;
