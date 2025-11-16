import {ADD_TASK, DELETE_TASK, EDIT_TASK} from "../actions/taskAction.ts";

interface actionProps {
    type: string,
    payload: {
        task?: string,
        index?: number,
    }

}

interface ITask {
    tasks: string[]
}

const initialState: ITask = {
    tasks: []
}

export const taskReducer = (state = initialState, action: actionProps) => {
    switch (action.type) {
        case DELETE_TASK:
            return {...state, tasks: state.tasks.filter((_, index) => index !== action.payload)};
        case ADD_TASK:
            return {...state, tasks: state.tasks.concat('New Task')};
        case EDIT_TASK:
            return {
                ...state, tasks: state.tasks.map(((task, index) =>
                    index === action.payload.index ? action.payload.task : task))}
        default:
            return state;

    }
}