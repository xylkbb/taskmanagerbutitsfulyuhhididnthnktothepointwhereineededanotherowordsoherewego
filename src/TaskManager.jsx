import { useState, useCallback } from 'react';
import TaskForm from './TaskForm';
import TaskFilters from './TaskFilters';
import TaskItem from './TaskItem';

const TaskManager = () => {
    // Initialize tasks state with the initial data
    const [tasks, setTasks] = useState([
        { id: 1, title: 'Learn React hooks', category: 'Study', completed: false },
        { id: 2, title: 'Complete assignment', category: 'School', completed: false },
        { id: 3, title: 'Buy groceries', category: 'Personal', completed: true }
    ]);

    // State for searchTerm (initial value: empty string)
    const [searchTerm, setSearchTerm] = useState('');

    // State for filterStatus (initial value: 'All')
    const [filterStatus, setFilterStatus] = useState('All');

    // handleAddTask function
    const handleAddTask = useCallback((title, category) => {
        const newTask = { id: Date.now(), title, category, completed: false };
        setTasks(prevTasks => [...prevTasks, newTask]);
    }, []);

    // handleToggleTask function
    const handleToggleTask = useCallback((taskId) => {
        setTasks(prevTasks =>
            prevTasks.map(task =>
                task.id === taskId
                    ? { ...task, completed: !task.completed }
                    : task
            )
        );
    }, []);

    // handleDeleteTask function
    const handleDeleteTask = useCallback((taskId) => {
        setTasks(prevTasks => prevTasks.filter(task => task.id !== taskId));
    }, []);

    // handleSearchChange function
    const handleSearchChange = useCallback((term) => {
        setSearchTerm(term);
    }, []);

    // handleFilterChange function
    const handleFilterChange = useCallback((status) => {
        setFilterStatus(status);
    }, []);

    // handleClearCompleted function
    const handleClearCompleted = useCallback(() => {
        setTasks(prevTasks => prevTasks.filter(task => !task.completed));
    }, []);

    // filteredTasks variable
    const filteredTasks = tasks.filter(task => {
        const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesFilter =
            filterStatus === 'All' ||
            (filterStatus === 'Complete' && task.completed) ||
            (filterStatus === 'Incomplete' && !task.completed);
        return matchesSearch && matchesFilter;
    });

    console.log('TaskManager rendered');

    return (
        <div style={{
            maxWidth: '800px',
            margin: '0 auto',
            padding: '20px',
            fontFamily: 'Arial, sans-serif'
        }}>
            <h1>Task Manager</h1>

            {/* Pass handleAddTask to TaskForm as onAddTask prop */}
            <TaskForm onAddTask={handleAddTask} />

            {/* Pass all required props to TaskFilters */}
            <TaskFilters
                searchTerm={searchTerm}
                filterStatus={filterStatus}
                onSearchChange={handleSearchChange}
                onFilterChange={handleFilterChange}
                onClearCompleted={handleClearCompleted}
                hasCompletedTasks={tasks.some(task => task.completed)}
            />

            <div style={{ marginTop: '20px' }}>
                {/* Show filteredTasks length */}
                <h3>Tasks ({filteredTasks.length})</h3>
                {/* Show message if no tasks match, otherwise map through filteredTasks */}
                {filteredTasks.length === 0 ? (
                    <p style={{ color: '#666', fontStyle: 'italic' }}>
                        {searchTerm || filterStatus !== 'All'
                            ? 'No tasks match your criteria.'
                            : 'No tasks yet. Add one above!'}
                    </p>
                ) : (
                    <div>
                        {filteredTasks.map(task => (
                            <TaskItem
                                key={task.id}
                                task={task}
                                onToggle={handleToggleTask}
                                onDelete={handleDeleteTask}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default TaskManager;