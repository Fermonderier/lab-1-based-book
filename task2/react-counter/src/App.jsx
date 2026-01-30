import { useState } from 'react';
import './App.css';

function Counter() {
    // Counter state: data -> render -> UI
    const [count, setCount] = useState(0);

    return (
        <div classNme="card">
            <div className='value' aria-label="counter-value">
                {count}
            </div>

            <div className="row">
                <button type="button" onClick={() => setCount((c) => c - 1)}>
                    Decrement
                </button>
                
                <button type="button" onClick={() => setCount((c) => c + 1)}>
                    Increment
                </button>
            </div>
        </div>
    )
}

export default function App() {
    return (
        <div className="container">
            <h2>React Counter (Lab 1.2)</h2>
            <Counter />
        </div>
    );
}