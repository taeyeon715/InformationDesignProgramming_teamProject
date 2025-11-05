import styled, {css} from "styled-components";
import { MdAdd } from 'react-icons/md'
import { useState } from "react";
import { useContext } from "react";
import { TodoDispatchContext } from '../TodoContext';
import { TodoNextIdContext } from '../TodoContext';


const CircleButton = styled.button`
    background: #38d9a9;
    &:hover {
        background: #63e6be;
    }
    &:active {
        background: #20c997;
    }

    z-index: 5;
    cursor: pointer;
    width: 80px;
    height: 80px;
    display: block;
    align-items: center;
    justify-content: center;
    font-size: 60px;
    position: absolute;
    left: 50%;
    bottom: 0px;
    transform: translate(-50%, 50%); //이렇게 해야 정확히 가운데에 온다. 딱 가운데에서부터 시작해 오른쪽으로 그려지기 때문에 이렇게 작성해줘야 우리가 볼 때, 가운데로 온다.
    color: white;
    border-radius: 50%;
    border: none;
    outline: none;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: 0.125s all ease-in;
    ${(props) =>
        props.open && // 하단에 +버든 부분이 열려있는지 닫혀있는지를 props로 받는다
        css`
            background: #ff6b6b;
            &:hover {
            background: #ff8787;
            }
            &:active {
            background: #fa5252;
            }
            transform: translate(-50%, 50%) rotate(45deg);
    `}
`;

//아래를 보면 div하나, form하나, input하나 이렇게 세개를 준다.
//div는 위치를 absolute로 절대적인 위치를 줬기 때문에 하단에 고정.
const InsertFormPositioner = styled.div`
    width: 100%;
    bottom: 0;
    left: 0;
    position: absolute;
`;
const InsertForm = styled.form`
    background: #f8f9fa;
    padding-left: 32px;
    padding-top: 32px;
    padding-right: 32px;
    padding-bottom: 72px;
    border-bottom-left-radius: 16px;
    border-bottom-right-radius: 16px;
    border-top: 1pxsolid #e9ecef;
`;
const Input =styled.input`
    padding: 12px;
    border-radius: 4px;
    border: 1px solid#dee2e6;
    width: 100%;
    outline: none;
    font-size: 18px;
    box-sizing: border-box;
`;

function TodoCreate() {
    //open이라는 변수를 초기값으로 관리중. 초기값은 false로 열려있지 않은 상태
    const [open, setOpen] = useState(false);
    {/* open에 값을 넣어주는데 렌더링까지. open의 상태가 !로 계속 전환된다 */}
    const onToggle = () => setOpen(!open);
    const [value, setValue] = useState('');
    const dispatch = useContext(TodoDispatchContext);
    const nextId = useContext(TodoNextIdContext);
    const onChange = (e) => setValue(e.target.value);
    const onSubmit = (e) => {
        e.preventDefault(); 
        dispatch({
            type: 'CREATE',
            todo: {
                id: nextId.current,
                text: value,
                done: false,
                },
        });
        setValue('');
        setOpen(false);
        nextId.current += 1;
    };

    return (
        <>
            {/* 여기 아래부분은 open이 true일때만 실행된다 */}
            {open && (
                <InsertFormPositioner>
                    <InsertForm onSubmit={onSubmit}>
                        <Input
                            autoFocus
                            placeholder='할 일을 입력 후, Enter를 누르세요'
                            onChange={onChange}
                            value={value}
                        />
                    </InsertForm>
                </InsertFormPositioner>
            )}
            {/* 여기 부분은 항상 실행. open의 상태를 props로 넘겨준다. 넘겨준 상태에 따라 +일지 그게 돌아가서 X일지가 결정된다. 버튼을 누르면 onToggle이 실행된다. */}
            <CircleButton onClick={onToggle} open={open}>
                <MdAdd />
            </CircleButton>
        </>
    );
}

export default TodoCreate;
