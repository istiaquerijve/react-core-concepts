import { useState } from "react"

export default function BatMan() {
    const[runs, setRuns] = useState(0)
    const[sixes, setSixes] = useState(0)
    const handleSingles = () => {
        const updateRuns = runs + 1;
        setRuns(updateRuns)
    }
    const handleSix = () => {
       const updateRuns = runs + 6;
       const updateSixes = sixes + 1;
       setSixes(updateSixes)
        setRuns(updateRuns)
    }
    const handleFour = () => {
       const updateRuns = runs + 4;
        setRuns(updateRuns)
    }
    return(
        <div className="">
            <h3>player: Tamim</h3>
            <p><small>six: {sixes}</small></p>
            {
                runs > 50 && <p>your runs in 50</p>
            }
            <h2>Score: {runs}</h2>
            <button onClick={handleSingles}>singles</button>
            <button onClick={handleFour}>four</button>
            <button onClick={handleSix}>six</button>
        </div>
    )
}