import React, { useState } from 'react';

// TODO: Wrap component in React.memo for performance optimization
// HINT: const TaskForm = React.memo(({ onAddTask }) => { ... });
// HINT: Don't forget TaskForm.displayName = 'TaskForm'; at the bottom
const TaskForm = ({ onAddTask }) => {
    // TODO: Create state for title (initial: empty string)
    // HINT: const [title, setTitle] = useState('');

    // TODO: Create state for category (initial: 'Personal')
    // HINT: const [category, setCategory] = useState('Personal');

    console.log('TaskForm rendered');

    // TODO: Create handleSubmit function that:
    // HINT: const handleSubmit = (e) => { e.preventDefault(); if (title.trim()) { onAddTask(title.trim(), category); setTitle(''); setCategory('Personal'); } };
    // - Prevents default form submission
    // - Checks if title is not empty (after trimming)
    // - Calls onAddTask with trimmed title and category
    // - Resets title to empty string and category to 'Personal'
    const handleSubmit = (e) => {
        // TODO: Implement form submission logic
    };

    return (
        <form onSubmit={handleSubmit} style={{
            backgroundColor: '#f8f9fa',
            padding: '20px',
            borderRadius: '8px',
            marginBottom: '20px'
        }}>
            <h3 style={{ marginTop: 0 }}>Add New Task</h3>

            <div style={{ display: 'flex', gap: '10px', alignItems: 'end' }}>
                <div style={{ flex: 1 }}>
                    <label htmlFor="task-title" style={{
                        display: 'block',
                        marginBottom: '5px',
                        fontWeight: 'bold'
                    }}>
                        Task Title:
                    </label>
                    {/* TODO: Create text input that:
              HINT: <input id="task-title" type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Enter task title..." style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '4px', fontSize: '16px' }} required />
              - Has value bound to title state
              - Updates title state on change
              - Has placeholder "Enter task title..."
              - Has required attribute
              - Has proper styling */}
                </div>

                <div>
                    <label htmlFor="task-category" style={{
                        display: 'block',
                        marginBottom: '5px',
                        fontWeight: 'bold'
                    }}>
                        Category:
                    </label>
                    {/* TODO: Create select dropdown that:
              HINT: <select id="task-category" value={category} onChange={(e) => setCategory(e.target.value)} style={{ padding: '10px', border: '1px solid #ddd', borderRadius: '4px', fontSize: '16px', backgroundColor: 'white' }}>
              HINT: Add <option value="Personal">Personal</option> etc. for each category
              - Has value bound to category state
              - Updates category state on change
              - Has options: Personal, Work, School, Study, Health, Hobby
              - Has proper styling */}
                </div>

                {/* TODO: Create submit button with:
            HINT: <button type="submit" style={{ backgroundColor: '#2ecc71', color: 'white', border: 'none', borderRadius: '4px', padding: '10px 20px', cursor: 'pointer', fontSize: '16px', fontWeight: 'bold' }} onMouseOver={(e) => e.target.style.backgroundColor = '#27ae60'} onMouseOut={(e) => e.target.style.backgroundColor = '#2ecc71'}>Add Task</button>
            - Type "submit"
            - Green background (#2ecc71)
            - Hover effect (darker green #27ae60)
            - Text "Add Task" */}
            </div>
        </form>
    );
};

// TODO: Set displayName to 'TaskForm'
// HINT: TaskForm.displayName = 'TaskForm';

export default TaskForm;