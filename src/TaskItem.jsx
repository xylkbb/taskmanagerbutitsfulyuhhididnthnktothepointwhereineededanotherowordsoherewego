import React from 'react';

// Wrapped in React.memo for performance optimization
const TaskItem = React.memo(({ task, onToggle, onDelete }) => {
    console.log(`TaskItem ${task.id} rendered`);

    return (
        <div style={{
            border: '1px solid #ddd',
            borderRadius: '8px',
            padding: '15px',
            marginBottom: '10px',
            backgroundColor: task.completed ? '#f0f8f0' : '#fff',
            display: 'flex',
            alignItems: 'center',
            gap: '15px'
        }}>
            <input
                type="checkbox"
                checked={task.completed}
                onChange={() => onToggle(task.id)}
                style={{ transform: 'scale(1.2)' }}
            />

            <div style={{ flex: 1 }}>
                <h4
                    style={{
                        margin: 0,
                        textDecoration: task.completed ? 'line-through' : 'none',
                        color: task.completed ? '#666' : '#333'
                    }}
                >
                    {task.title}
                </h4>
                <p style={{ margin: 0, fontSize: '0.9em', color: '#888' }}>
                    Category: {task.category}
                </p>
            </div>
            <button
                onClick={() => onDelete(task.id)}
                style={{
                    backgroundColor: '#ff4757',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    padding: '8px 12px',
                    cursor: 'pointer',
                    fontSize: '0.9em'
                }}
                onMouseOver={e => e.target.style.backgroundColor = '#ff3838'}
                onMouseOut={e => e.target.style.backgroundColor = '#ff4757'}
            >
                Delete
            </button>
        </div>
    );
});

TaskItem.displayName = 'TaskItem';

export default TaskItem;