import { useState } from "react"

function Setting({onMinChange, onMaxChange}) {
    const [minInput, setMinInput] = useState('');
    const [maxInput, setMaxInput] = useState('');

    const handleMinChange = (e) => {
        setMinInput(e.target.value);
        onMinChange(Number(e.target.value))
    }

    const handleMaxChange = (e) => {
        setMaxInput(e.target.value);
        onMaxChange(Number(e.target.value))
    }

    return(
        <div className="setting">
            <label>
                Min:
                <input 
                type="number" 
                value={minInput} 
                placeholder="0" 
                onChange={handleMinChange} 
                />
            </label>
            <label>
                Max:
                <input 
                type="number" 
                value={maxInput} 
                placeholder="10" 
                onChange={handleMaxChange} 
                />
            </label>
        </div>
    )
}

export default Setting