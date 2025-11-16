import {useRef, useState} from "react";
import {useDispatch} from "react-redux";
import {deleteTask, editTask} from "../actions/taskAction.ts";

interface Props {
    children: string,
    position: number,
}

const Task = ({children, position}: Props) => {
    const [isEditing, setIsEditing] = useState(false);
    const textId = useRef<HTMLTextAreaElement>(null);
    const dispatch = useDispatch();


    if (isEditing) {
        return (
            <div className={'box'}>
                <textarea ref={textId} defaultValue={children}></textarea>
                <button onClick={() => {
                    dispatch(editTask(position, textId.current!.value));
                    setIsEditing(false)
                }}
                        className={'btn success'}>Save
                </button>
            </div>
        )
    } else {
        return (
            <div className={'box'}>
                <div>{children}</div>
                <button onClick={() => setIsEditing(true)} className={'btn light'}>Edit</button>
                <button onClick={() => {
                    dispatch(deleteTask(position));
                }} className={'btn red'}>Remove
                </button>
            </div>
        )
    }
}


export default Task;