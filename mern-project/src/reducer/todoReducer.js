export const intialState = []

export function todoReducer(state,action){
    switch(action.type){
        case "ADD":
            return [...state, action.payload]
        case "DELETE":
            return state.filter((_,i)=> i !== action.payload) 
        default:
            return state
    }
}