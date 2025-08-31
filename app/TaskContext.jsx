"use client";
import { createContext, useContext, useState, useEffect } from "react";

const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
    const [tasks, setTasks] = useState([]);

    // Load tasks from localStorage
    useEffect(() => {
        const saved = localStorage.getItem("tasks");
        if (saved) setTasks(JSON.parse(saved));
    }, []);

    // Save tasks whenever updated
    useEffect(() => {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }, [tasks]);

    const addTask = (task) => {
        setTasks([...tasks, { id: Date.now(), text: task, completed: false }]);
    };

    const completeTask = (id) => {
        setTasks(tasks.map((t) => (t.id === id ? { ...t, completed: true } : t)));
    };

    const deleteTask = (id) => {
        setTasks(tasks.filter((t) => t.id !== id));
    };

    return (
        <TaskContext.Provider value={{ tasks, addTask, completeTask, deleteTask }}>
            {children}
        </TaskContext.Provider>
    );
};
export const useTasks = () => useContext(TaskContext);