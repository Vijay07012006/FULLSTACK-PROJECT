import React, { useEffect, useState } from 'react';

function FComponent() {
    const [x, setX] = useState(0);
    const [y, setY] = useState(0);

    // Mount + Unmount
    useEffect(() => {
        console.log("Mounted");

        return () => {
            console.log("Unmounted");
        };
    }, []);
    
    // useEffect(()=>{
    //     console.log("unmounted");

    // });

    // Update when x changes
    useEffect(() => {
        console.log("X Updated");
    }, [x]);

    return (
        <>
            <h3>FComponent</h3>
            <h5>X: {x} | Y: {y}</h5>

            <button onClick={() => setX(x + 1)}>Click X</button>
            <button onClick={() => setY(y + 1)}>Click Y</button>
        </>
    );
}

export default FComponent;

