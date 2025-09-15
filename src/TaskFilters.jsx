import React from 'react';

const TaskFilters = React.memo(({
                                    searchTerm,
                                    filterStatus,
                                    onSearchChange,
                                    onFilterChange,
                                    onClearCompleted,
                                    hasCompletedTasks
                                }) => {
    console.log('TaskFilters rendered');

    return (
        <div style={{
            backgroundColor: '#f8f9fa',
            padding: '20px',
            borderRadius: '8px',
            marginBottom: '20px'
        }}>
            <h3 style={{ marginTop: 0 }}>Filter & Search Tasks</h3>

            <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 200px auto',
                gap: '15px',
                alignItems: 'end'
            }}>
                <div>
                    <label htmlFor="search-input" style={{
                        display: 'block',
                        marginBottom: '5px',
                        fontWeight: 'bold'
                    }}>
                        Search Tasks:
                    </label>
                    <input
                        id="search-input"
                        type="text"
                        value={searchTerm}
                        onChange={(e) => onSearchChange(e.target.value)}
                        placeholder="Search by title..."
                        style={{
                            width: '100%',
                            padding: '10px',
                            border: '1px solid #ddd',
                            borderRadius: '4px',
                            fontSize: '16px'
                        }}
                    />
                </div>

                <div>
                    <label htmlFor="filter-select" style={{
                        display: 'block',
                        marginBottom: '5px',
                        fontWeight: 'bold'
                    }}>
                        Filter by Status:
                    </label>
                    <select
                        id="filter-select"
                        value={filterStatus}
                        onChange={(e) => onFilterChange(e.target.value)}
                        style={{
                            width: '100%',
                            padding: '10px',
                            border: '1px solid #ddd',
                            borderRadius: '4px',
                            fontSize: '16px',
                            backgroundColor: 'white'
                        }}
                    >
                        <option value="All">All Tasks</option>
                        <option value="Complete">Completed</option>
                        <option value="Incomplete">Incomplete</option>
                    </select>
                </div>

                <button
                    onClick={onClearCompleted}
                    disabled={!hasCompletedTasks}
                    style={{
                        backgroundColor: hasCompletedTasks ? '#e74c3c' : '#bdc3c7',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        padding: '10px 15px',
                        cursor: hasCompletedTasks ? 'pointer' : 'not-allowed',
                        fontSize: '14px',
                        fontWeight: 'bold'
                    }}
                    onMouseOver={(e) => {
                        if (hasCompletedTasks) e.target.style.backgroundColor = '#c0392b';
                    }}
                    onMouseOut={(e) => {
                        if (hasCompletedTasks) e.target.style.backgroundColor = '#e74c3c';
                    }}
                >
                    Clear Completed
                </button>
            </div>
        </div>
    );
});

TaskFilters.displayName = 'TaskFilters';

export default TaskFilters;