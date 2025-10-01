'use client'

import { useState } from "react"

export default function Number() {
    const [number, setNumber] = useState(0)

    console.log('Number Component Rendered')

    const updateNumber = n => setNumber(number + n);



    let numColor = 'text-sky-700';
    if (number > 100) numColor = 'text-red-700'
    else if (number < 50) numColor = 'text-green-700'

    return (
        <>
            <h2 className="text-2xl font-black">Number</h2>

            <div className="text-3xl my-6 flex gap-4 justify-center">
                <span className={`${numColor} border p-2`}>{number}</span>
            </div>

            <div className="text-3xl my-6 flex gap-4 justify-center">

                {/* Replace all these buttons with a map function on the buttons array */}
                {/* Make to loops, one for positive and one for negative */}
                <button onClick={() => updateNumber(1)}>1+</button>
                <button onClick={() => updateNumber(5)}>5+</button>
                <button onClick={() => updateNumber(15)}>15+</button>
                <button onClick={() => updateNumber(25)}>25+</button>
                <button onClick={() => updateNumber(-1)}>1-</button>
                <button onClick={() => updateNumber(-5)}>5-</button>
                <button onClick={() => updateNumber(-15)}>15-</button>
                <button onClick={() => updateNumber(-25)}>25-</button>

            </div>
        </>
    )
}