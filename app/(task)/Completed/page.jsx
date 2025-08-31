"use client";
import { useTasks } from "../../TaskContext";

export default function CompletedPage() {
    const { tasks } = useTasks();
    const completed = tasks.filter((t) => t.completed);

    return (
        <div className="p-6">
            <h1 className="text-xl font-bold mb-4">Completed Tasks</h1>
            {completed.length === 0 ? (
                <p>No completed tasks yet!</p>
            ) : (
                <ul className="space-y-2">
                    {completed.map((task) => (
                        <li key={task.id} className="bg-green-200 p-2 rounded">
                            {task.text}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
