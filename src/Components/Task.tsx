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
        <section className="w-[300px] my-[50px] mx-auto bg-(--sec-background) rounded-md p-6 md:w-[400px]">
            <h2 className="text-center text-(--yelow) font-bold m-0 text-lg md:text-xl">My Tasks</h2>
            <form onSubmit={handleSubmit} className="flex flex-col">
                <label>YOUR TASK</label>
                <input type="text" value={task} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTask(e.target.value)} />
                <label>YOUR TASK DETAILS</label>
                <input type="text" value={taskDetail} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTaskDetail(e.target.value)} />
                <button className="p-1.5 rounded-sm bg-(--yelow) font-bold cursor-pointer text-xs md:text-sm">Add Task</button>
            </form>
            {
                data.length < 1 && <div className="text-(--msg) border border-(--msg) rounded-lg p-1.5 text-center mt-5 text-[10px] md:text-sm">You have no task for today. Start adding some!</div>
            }
            {
                data.length > 3 && <div className="text-(--yelow) border-(--yelow) border rounded-lg text-center mt-5 p-1.5"><p className="text-[10px] md:text-sm">Warning</p><p className="text-[8px] md:text-xs">You are adding too many tasks for the day. Don't put too much pressure on you!</p></div>
            }
            <div className="text-white flex flex-wrap">
                {
                    data && data.map((value, index) => <div className="bg-(--data) m-2 p-3 rounded-sm flex items-start mt-4" key={index}>
                        <div>
                            <p className="text-lg font-bold mt-0">{value.task}</p>
                            <p className="content">{value.detail}</p>
                        </div>
                        <button className="text-(--delete) cursor-pointer ml-5 bg-(--data) p-0 border-0 mt-1.5 text-sm" onClick={() => handleDelete(index)}>Delete</button>
                    </div>)
                }
            </div>
        </section>
    )
}

export default Task;