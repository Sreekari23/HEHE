import { useState, memo } from 'react';

const TwentyThree = () => {
  const [tasks, setTasks] = useState(['Task 1', 'Task 2', 'Task 3', 'Task 4']);

  const handleDelete = (indexToDelete) => {
    setTasks(tasks.filter((_, index) => index !== indexToDelete));
  };

  return (
    <div>
      <h2>Question 23: Delete Task</h2>
      <ul>
        {tasks.map((task, index) => (
          <li key={index}>
            {task} <button onClick={() => handleDelete(index)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default memo(TwentyThree);
