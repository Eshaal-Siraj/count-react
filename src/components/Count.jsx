import { useState } from "react";
function Count() {
    const [count, setCount] = useState(0);
    return (
        <div>
            <h1>counter</h1>
            <h2>{count}</h2>
            <button onClick={() => setCount(count + 1)}>+ increment</button>
            <button onClick={() => setCount(count - 1)}>- increment</button>
            <button onClick={() => setCount(0)}>reset</button>


        </div>
    );
}
export default Count;