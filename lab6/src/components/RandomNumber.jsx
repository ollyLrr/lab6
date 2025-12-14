import { useState } from "react";

function RandomNumber() {
    const [number, setNumber] = useState(Math.floor(Math.random() * 150));
    const handleClick = () => {
        setNumber(Math.floor(Math.random() * 150));
    };

    return (
        <div>
            <h2>Випадкове число: {number}</h2>
            <button onClick={handleClick}>Оновити</button>
        </div>
    );
}

export default RandomNumber;