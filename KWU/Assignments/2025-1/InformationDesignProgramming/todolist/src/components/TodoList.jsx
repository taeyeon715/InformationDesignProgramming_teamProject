import React, { useContext } from 'react';
import styled from 'styled-components';
import TodoItem from './TodoItem';
import { TodoStateContext, TodoDispatchContext } from '../TodoContext';
// darg & drop 관련 라이브러리
import {
    DndContext,
    closestCenter,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
} from '@dnd-kit/core';
import {
    arrayMove,
    SortableContext,
    sortableKeyboardCoordinates,
    verticalListSortingStrategy,
} from '@dnd-kit/sortable';

const TodoListBlock = styled.div`
    flex: 1;
    padding: 20px 32px;
    padding-bottom: 48px;
    overflow-y: auto;
`;

function TodoList() {
    const todos = useContext(TodoStateContext); //상태를 받아온다.
    const dispatch = useContext(TodoDispatchContext);

    // 드래그 센서 설정
    const sensors = useSensors(
        useSensor(PointerSensor),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    // 드래그가 끝났을 때 실행되는 함수
    const handleDragEnd = (event) => {
        const { active, over } = event;

        if (active.id !== over.id) {
            const oldIndex = todos.findIndex((todo) => todo.id === active.id);
            const newIndex = todos.findIndex((todo) => todo.id === over.id);

            const newOrder = arrayMove(todos, oldIndex, newIndex);
            dispatch({ type: 'REORDER', newOrder });
        }
    };

    return (
        <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
        >
            <SortableContext
                items={todos.map((todo) => todo.id)}
                strategy={verticalListSortingStrategy}
            >
                <TodoListBlock>
                    {todos.map((todo) => (
                        <TodoItem
                            key={todo.id}
                            id={todo.id}
                            text={todo.text}
                            done={todo.done}
                        />
                    ))}
                </TodoListBlock>
            </SortableContext>
        </DndContext>
    );
}
export default TodoList;