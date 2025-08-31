"use client";
import { useState } from "react";
import { useTasks } from "../../TaskContext";
import { useRouter } from "next/navigation";

export default function AddTaskPage() {
    const [task, setTask] = useState("");
    const { addTask } = useTasks();
    const router = useRouter();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!task.trim()) return;
        addTask(task);
        router.push("/"); // go back to home
    };

    return (
        <div className="p-6">
            <h1 className="text-xl font-bold mb-4">Add Task</h1>
            <form onSubmit={handleSubmit} className="flex gap-2">
                <input
                    value={task}
                    onChange={(e) => setTask(e.target.value)}
                    placeholder="Enter task"
                    className="outline-none border p-2 rounded w-full"
                />
                <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
                    Add
                </button>
            </form>
        </div>
    );
}
