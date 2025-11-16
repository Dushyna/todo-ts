import './App.css'
import Task from "./components/Task.tsx";
import {useDispatch, useSelector} from "react-redux";
import {addTask} from "./actions/taskAction.ts";
import type {RootState} from "./configStore/store.ts"


function App() {
    const tasks: string[] = useSelector((state: RootState) => state.tasks);
    const dispatch = useDispatch();


    return (
        <div className={'field'}>
            <button className={'btn new'} onClick={() => dispatch(addTask())}>Add Task</button>
            {tasks.map((task: string, i: number) => (
                <Task
                    key={i + 1}
                    position={i}
                >{task}</Task>))}
        </div>
    )
}

export default App
