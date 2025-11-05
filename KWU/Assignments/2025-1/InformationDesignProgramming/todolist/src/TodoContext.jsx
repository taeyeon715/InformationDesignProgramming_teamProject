import React, { useReducer, createContext, useRef } from 'react';

const initialTodos = [
    { id: 1, text: '헬스장 가기', done: true },
    { id: 2, text: '정디프 과제', done: true },
    { id: 3, text: '팀플 미팅', done: false },
    { id: 4, text: '영화 예매', done: false },
];

// todoReducer(state, action) <- 두개 인자 설명
// state : "const [state, dispatch] = useReducer(todoReducer, initialTodos);" <<- 여기서 useReducer선언할때 초기값으로 주는게 현재 상태 그대로 state. 즉, 여기서는 바로 위에 id:1....부터 있는 객체 4개가 useReducer의 초기값인 state이다. 
// action : 다른 컴포넌트에서 쓰이는 dispatch 자체가 여기에는 action이라는 인자로 들어오는 거
function todoReducer(state, action) {
    switch (action.type) {
        case 'CREATE': // action으로 새로운게 들어오면 기존 배열 뒤에 가져다가 붙인다.
            return [...state, action.todo];
        case 'TOGGLE': // map을 활용해서 내가 클릭한 애랑 todo_id가 같은 애에 대해서 done에 대한 내용만 뒤집어준다. 같지 않으면 기존 todo를 그대로 반환.
            return state.map((todo) =>
                todo.id === action.id ? { ...todo, done: !todo.done } : todo
            );
        case 'REMOVE': // 내가 선택한거랑 다른 애들만 남겨서 filter을 쓰면 클릭한 애 빼고 남는다.
            return state.filter((todo) => todo.id !== action.id);
        case 'REVISE': // 내가 선택한 todo의 text를 새로운 text로 변경
            return state.map((todo) =>
                todo.id === action.id ? { ...todo, text: action.text } : todo
            );
        case 'REORDER': // drag & drop으로 todo 순서 변경
            return action.newOrder;
        default:
            throw new Error(`Unhandled action type: ${action.type}`);
    }
}

export const TodoStateContext = createContext();    // head에서 사용
export const TodoDispatchContext = createContext(); // 
export const TodoNextIdContext = createContext();   // create에서 사용

export function TodoProvider({ children }) {
    const [state, dispatch] = useReducer(todoReducer, initialTodos);
    const nextId = useRef(5);
    return (
        <TodoStateContext.Provider value={state}>
            <TodoDispatchContext.Provider value={dispatch}>
                <TodoNextIdContext.Provider value={nextId}>
                    {children}
                </TodoNextIdContext.Provider>
            </TodoDispatchContext.Provider>
        </TodoStateContext.Provider>
    );
}