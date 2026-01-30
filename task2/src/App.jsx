import { useState } from 'react';
import './App.css';

export default function App() {
    // UI state controls whether the paragraph has the "hihglight" class.
    const [isHighlighted, setIsHighlighted] = useState(false);

    return (
        <div className="container">
            <h2>Declarative (React) Version</h2>

            <button onClick={() => setIsHighlighted((prew) => !prew)}>
                Toggle Highlight
            </button>

            <p className={isHighlighted ? 'highlight' : ''}>
                This paragraph will be highlighted when you click the button.
            </p>
        </div>
    );
}