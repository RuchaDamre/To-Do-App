import React from "react";
import './task.css';

function Task() {

    type Obj = {
        task: string;
        detail: string;
    }
    const [task, setTask] = React.useState<string>('');
    const [taskDetail, setTaskDetail] = React.useState<string>('');
    const [data, setData] = React.useState<Obj[]>([]);

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const obj: Obj = {
            task: task,
            detail: taskDetail,
        }
        setData([...data, obj]);
        setTask('');
        setTaskDetail('');
    }

    function handleDelete(index: number) {
        const newData: Obj[] = data.filter((_, i) => i !== index);
        setData(newData);
    }

    return (
        <section>
            <h2>My Tasks</h2>
            <form onSubmit={handleSubmit}>
                <label>YOUR TASK</label>
                <input type="text" value={task} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTask(e.target.value)} />
                <label>YOUR TASK DETAILS</label>
                <input type="text" value={taskDetail} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTaskDetail(e.target.value)} />
                <button className="addTask">Add Task</button>
            </form>
            {
                data.length < 1 && <div className="msg">You have no task for today. Start adding some!</div>
            }
            {
                data.length > 3 && <div className="warning"><p className="warning-heading">Warning</p><p className="warning-text">You are adding too many tasks for the day. Don't put too much pressure on you!</p></div>
            }
            <div className="task-container">
                {
                    data && data.map((value, index) => <div className="task-data" key={index}>
                        <div>
                            <p className="heading">{value.task}</p>
                            <p className="content">{value.detail}</p>
                        </div>
                        <button className="delete" onClick={() => handleDelete(index)}>Delete</button>
                    </div>)
                }
            </div>
        </section>
    )
}

export default Task;