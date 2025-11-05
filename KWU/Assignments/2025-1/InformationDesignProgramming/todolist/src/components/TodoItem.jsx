import styled, { css } from 'styled-components';
import React, { useContext, useState, useEffect } from "react";
import { MdDone, MdDelete, MdDragHandle } from 'react-icons/md';
import { LuPencilLine } from "react-icons/lu";
import { TodoDispatchContext } from '../TodoContext';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

const Remove = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    color: #dee2e6;
    font-size: 24px;
    cursor: pointer;
    &:hover {
        color: #ff6b6b;
    }
    display: none;
`;

const Revise = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    color: #dee2e6;
    font-size: 24px;
    cursor: pointer; 
    &:hover {
        color: #6c5ce7;
    }
    display: none; 
`;

const DragHandle = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    color: #dee2e6;
    font-size: 24px;
    cursor: grab;
    margin-right: 8px;
    &:hover {
        color: #495057;
    }
    &:active {
        cursor: grabbing;
    }
    display: none;
`;

const TodoItemBlock = styled.div`
    display: flex;
    align-items: center;
    padding-top: 12px;
    padding-bottom: 12px;
    &:hover {
        ${Revise} {
            display: initial; 
        }
        ${Remove} {
            display: initial;
        }
        ${DragHandle} {
            display: initial;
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
    cursor: pointer;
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
    ${(props) =>
        props.done &&
        css`
            color: #ced4da;
        `}
`;

const Input = styled.input`
    flex: 1;
    font-size: 21px;
    color: #495057;
    border: none;
    border-bottom: 1px solid #6c5ce7;
    outline: none;
    background: transparent;
    padding: 2px 0;
`;

function TodoItem({ id, done, text }) {
    const dipatch = useContext(TodoDispatchContext);
    const [isEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState(text);
    
    useEffect(() => {
        setEditText(text);
    }, [text]);
    
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({ id: id });
    
    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.5 : 1,
    };
    
    const onToggle = () => dipatch({ type: 'TOGGLE', id });
    const onRemove = () => dipatch({ type: 'REMOVE', id });
    
    const onRevise = (e) => {
        e.stopPropagation();
        setIsEditing(true);
        setEditText(text);
    };
    
    const onSubmitRevise = () => {
        if (editText.trim() !== '') {
            dipatch({ type: 'REVISE', id, text: editText });
        } else {
            setEditText(text);
        }
        setIsEditing(false);
    };
    
    const onCancelRevise = () => {
        setEditText(text);
        setIsEditing(false);
    };
    
    const onKeyDown = (e) => {
        if (e.key === 'Enter') {
            onSubmitRevise();
        } else if (e.key === 'Escape') {
            onCancelRevise();
        }
    };
    
    const onBlur = () => {
        setTimeout(() => {
            if (isEditing) {
                onSubmitRevise();
            }
        }, 150);
    };

    return(
        <TodoItemBlock ref={setNodeRef} style={style}>
            <CheckCircle done={done} onClick={onToggle}>
                {done && <MdDone />}
            </CheckCircle>
            {isEditing ? (
                <Input 
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    onKeyDown={onKeyDown}
                    onBlur={onBlur}
                    autoFocus
                />
            ) : (
                <Text done={done}>{text}</Text>
            )}
            <Revise onClick={onRevise}>
                <LuPencilLine />
            </Revise>
            <Remove onClick={onRemove}>
                <MdDelete />
            </Remove>
            <DragHandle {...attributes} {...listeners}>
                <MdDragHandle />
            </DragHandle>
        </TodoItemBlock>
    );
}

export default TodoItem;
