import React, { useState, useEffect } from 'react';
import './App.css'

function ContadorCurtidas() {
    const [curtidas, setCurtidas] = useState(0);
    
    // useEffect com dependência no estado 'curtidas':
    // Verifica se as curtidas atingiram ou ultrapassaram 5
    useEffect(() => {
        if (curtidas >= 5) {
            console.log('Curtidas em alta!');
            alert('Curtidas em alta!');
        }
    }, [curtidas]);
    
    const incrementarCurtidas = () => {
        setCurtidas(curtidas + 1);
    };
    
    return (
        <div>
            <h2>Contador de Curtidas</h2>
            <p>Número de curtidas: {curtidas}</p>
            <button onClick={incrementarCurtidas}>Curtir</button>
            {curtidas >= 5 && <p> Curtidas em Alta!</p>}
        </div>
    );
}

export default ContadorCurtidas;