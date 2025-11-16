export const DELETE_TASK = "DELETE_TASK";
export const ADD_TASK = "ADD_TASK";
export const EDIT_TASK = "EDIT_TASK";

export const deleteTask = (index: number) => ({
    type: DELETE_TASK,
    payload: index
})
export const addTask = () => ({
    type: ADD_TASK

})
export const editTask = (index: number, task: string) => ({
    type: EDIT_TASK,
    payload: {index, task}

})