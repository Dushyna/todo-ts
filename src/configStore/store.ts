import {legacy_createStore as createStore} from "redux";
import {taskReducer} from "../reducer/taskReducer.ts";

export interface RootState {
    tasks:string[],
}
export const store=createStore(taskReducer);