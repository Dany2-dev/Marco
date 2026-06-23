'use client'

import { useState } from "react"

type Task = {
    id: number
    text: string
    done: boolean
}

export default function Page() {

    const [inputValue, setInputValue] = useState<string>('')
    const [tasks, setTasks] = useState<Task[]>([])

    const addTask = () => {
        const text = inputValue.trim()
        if (text === '') return
        setTasks([...tasks, { id: Date.now(), text, done: false }])
        setInputValue('')
    }

    const toggleTask = (id: number) => {
        setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t))
    }

    const deleteTask = (id: number) => {
        setTasks(tasks.filter(t => t.id !== id))
    }

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') addTask()
    }

    const pending = tasks.filter(t => !t.done).length

    return (
        <main className="min-h-screen flex justify-center p-6">
            <div className="w-full max-w-md">
                <h1 className="text-2xl font-bold mb-1">Lista de tareas</h1>
                <p className="text-sm opacity-60 mb-4">
                    {tasks.length === 0
                        ? 'No hay tareas todavía'
                        : `${pending} pendiente(s) de ${tasks.length}`}
                </p>

                <div className="flex gap-2 mb-4">
                    <input
                        placeholder="Escribe una tarea"
                        className="flex-1 rounded border border-gray-400 px-3 py-2 bg-transparent outline-none focus:border-blue-500"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={handleKeyDown}
                    />
                    <button
                        className="rounded bg-blue-600 text-white px-4 py-2 font-medium hover:bg-blue-700 disabled:opacity-40"
                        onClick={addTask}
                        disabled={inputValue.trim() === ''}
                    >
                        Añadir
                    </button>
                </div>

                <ul className="flex flex-col gap-2">
                    {tasks.map(task => (
                        <li
                            key={task.id}
                            className="flex items-center gap-3 rounded border border-gray-300 px-3 py-2"
                        >
                            <input
                                type="checkbox"
                                checked={task.done}
                                onChange={() => toggleTask(task.id)}
                                className="h-4 w-4 cursor-pointer"
                            />
                            <span className={`flex-1 ${task.done ? 'line-through opacity-50' : ''}`}>
                                {task.text}
                            </span>
                            <button
                                onClick={() => deleteTask(task.id)}
                                className="text-red-500 hover:text-red-700 text-sm font-medium"
                                aria-label="Eliminar tarea"
                            >
                                Borrar
                            </button>
                        </li>
                    ))}
                </ul>
            </div>
        </main>
    )
}
