import { createGlobalStyle } from 'styled-components';
import TodoTemplate from "./components/TodoTemplate";
import TodoHead from "./components/TodoHead";
import TodoList from "./components/TodoList";
import TodoCreate from "./components/TodoCreate";
import { TodoProvider } from './TodoContext';

const GlobalStyle = createGlobalStyle`
    body{
        background-color : #e9ecef
    }
`;

function App() {
    return (
        <TodoProvider> {/* 밑에 애들이 모두 TodoProvider에 접근이 가능해진다 */}
            <GlobalStyle />
            <TodoTemplate>
                <TodoHead />
                <TodoList />
                <TodoCreate />
            </TodoTemplate>
        </TodoProvider>
    );
}

export default App;
