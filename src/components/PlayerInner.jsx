import { useState } from "react";

export default function PlayerInner({name, symbol, isActive, onChangeName}) {
    const [edit, setEdit] = useState(false);
    const [newName, setNewName] = useState(name);

    function changeEdit() {
        setEdit((initial) => !initial);
        if(edit) {
            onChangeName(symbol, newName);
        }
    }

    function changeName(e) {
        setNewName(e.target.value);
    }

    return (
        <li className={isActive ? 'active' : undefined}>
            <span className="player">
            <span className="player-name">{!edit ? newName : <input type="text" value={newName} onChange={changeName}></input>}</span>
            <span className="player-symbol">{symbol}</span>
            </span>
            <button onClick={changeEdit}>
                {!edit ? 'Edit' : 'Save'}
            </button>
        </li>
    );
}