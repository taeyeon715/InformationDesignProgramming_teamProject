import styled, { css } from 'styled-components'; //이렇게 해야 45,58번째 줄에서 사용한 css를 자바스크립트가 인식해 오류가 사라진다
import React, { useContext } from "react";
import { MdDone, MdDelete } from 'react-icons/md'
import { TodoDispatchContext } from '../TodoContext';

const Remove = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    color: #dee2e6;
    font-size: 24px;
    cursor: pointer; //커서를 가져가면 포인터 모양이 바뀜
    &:hover {
        color: #ff6b6b;
    }
    display: none; //기본적으로 휴지통모양이 보이지 않다가
`;

const TodoItemBlock = styled.div`
    display: flex;
    align-items: center;
    padding-top: 12px;
    padding-bottom: 12px;
    &:hover {
        ${Remove} {
            display: initial; //여기 위 hover가 작동하면서 요소에 마우스가 올라가면 none상태에서 initial상태로 바뀌면서 눈에 보인다
        }
    }
`;

const CheckCircle = styled.div`
    width: 32px;
    height: 31px;
    border-radius: 16px;
    border: 1px solid #ced4da;
    font-size: 24px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: 20px;
    cursor: pointer; //클릭을 할 수 있게 포인터 지정
    //여기서부터 아래는 자바스크립트로 props라는 익명함수가 들어가있음.
    //done의 상태에 따라 color가 재정의 된다.
    ${(props) =>
        props.done &&
        css`
            border: 1px solid #38d9a9;
            color: #38d9a9;
            `}
            `;

const Text = styled.div`
    flex: 1;
    font-size: 21px;
    color: #495057;
    //done의 상태에 따라 color가 재정의 된다.
    ${(props) =>
        props.done &&
        css`
            color: #ced4da;
        `}
`;

function TodoItem({ id, done, text }) {
    const dipatch = useContext(TodoDispatchContext);
    const onToggle = () => dipatch({ type: 'TOGGLE', id }); //dispatch에서 type지정해놓은 것을 사용
    const onRemove = () => dipatch({ type: 'REMOVE', id });


    return(
        <TodoItemBlock>
            {/* CheckCircle을 클릭하면 onToggle 함수가 실행되면서 dispatch로 전달되면서 dispatch로 구현되어 있는 rodoReducer이 실행되면서 그 안에 type으로 인해 case문에 해당하는 조건이 실행된다 */}
            <CheckCircle done={done} onClick={onToggle}>
                {done && <MdDone />}
            </CheckCircle>
            <Text done={done}>{text}</Text>
            
            <Remove onClick={onRemove}>
                <MdDelete />
            </Remove>
        </TodoItemBlock>
    );
}

export default TodoItem;