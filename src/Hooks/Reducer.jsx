import React, { useReducer } from 'react';
// import { Button } from '@components/ui/button';
import { Button } from "../components/ui/button";
const reducer = (state, action) => {
    switch (action.type) {
        case "INCREMENT":
            return { Count: state.Count + 1 };

        case "DECREMENT":
            return { Count: state.Count - 1 };

        case "RESET":
            return { Count: 0 };

        default:
            return state;
    }
};

const Reducer = () => {
    const [state, dispatch] = useReducer(reducer, { Count: 0 });

    return (
        <div>
            <h1>Count: {state.Count}</h1>
            <Button variant ="destructive" onClick={() => dispatch({ type: "INCREMENT" })}>+</Button>

            
            <Button variant="secondary" onClick={() => dispatch({ type: "DECREMENT" })}>
                ➖
            </Button>

            <Button variant="outline" onClick={() => dispatch({ type: "RESET" })}>
                🔄
            </Button>
        </div>
    );
};

export default Reducer;