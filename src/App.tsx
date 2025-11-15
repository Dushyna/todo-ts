import { useState } from 'react'
import './App.css'
import Task from "./components/Task.tsx";

function App() {
    const [tasks, setTasks] = useState<string[]>([]);
    const deleteTasks = (index:number) => {
        const tasksCopy = [...tasks];
        tasksCopy.splice(index, 1);
        setTasks(tasksCopy);
    }
    const addTask = () => {
        setTasks([...tasks, 'New task']);
    }
    const editTask = (index:number, value:string) => {
        const tasksCopy = [...tasks];
        tasksCopy[index] = value;
        setTasks(tasksCopy);
    }

    return (
        <div className={'field'}>
            <button className={'btn new'} onClick={addTask}>Add Task</button>
            {tasks.map((task, i) => (
                <Task
                    key={i + 1}
                    position={i}
                    remove={deleteTasks}
                    edit={editTask}
                >{task}</Task>))}
        </div>
    )
}

export default App
