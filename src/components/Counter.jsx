'use client'

import { useState } from "react"

export default function Counter() {
    const [counter, setCounter] = useState(4)


    console.log('Counter Component Rendered')

    // const increase = () => {
    //   setCounter(counter + 1);
    // }

    // const decrease = () => {
    //   setCounter(counter - 1)
    // }

    return (
        <>
            <h2 className="text-2xl font-black">Counter</h2>

            <div className="text-3xl my-6 flex gap-4 justify-center">

                <button onClick={() => setCounter(counter + 1)}>+</button>

                <span>{counter}</span>

                <button onClick={() => setCounter(counter - 1)}>-</button>

            </div>
        </>
    )
}