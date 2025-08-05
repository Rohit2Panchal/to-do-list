document.addEventListener('DOMContentLoaded', () => {
    
    const taskInput = document.getElementById('taskInput');
    const addTaskBtn = document.getElementById('addTaskBtn');
    const taskList = document.getElementById('taskList');

    addTaskBtn.addEventListener('click', addTask);

    taskInput.addEventListener('keypress', (event) => {
        
        if (event.key === 'Enter') {
            addTask();
        }
    });

    taskList.addEventListener('click', handleTaskAction);


   
    function addTask() {
     
        const taskText = taskInput.value.trim();

        
        if (taskText === '') {
            alert('Please enter a task.');
            return; 
        }

      
        const li = document.createElement('li');

       
        const taskSpan = document.createElement('span');
        taskSpan.textContent = taskText;

        
        const removeBtn = document.createElement('button');
        removeBtn.textContent = 'Remove';
        removeBtn.className = 'remove-btn'; 

      
        li.appendChild(taskSpan);
        li.appendChild(removeBtn);

       
        taskList.appendChild(li);

        
        taskInput.value = '';

       
        taskInput.focus();
    }

    /**
     * Handles actions within the task list (marking complete or removing).
     * @param {Event} event - The click event object.
     */
    function handleTaskAction(event) {
        const target = event.target;

        
        if (target.classList.contains('remove-btn')) {
           
            const li = target.parentElement;
            taskList.removeChild(li);
        }
        else if (target.tagName === 'LI' || target.tagName === 'SPAN') {
            
            const li = target.closest('li');
            if (li) {
                li.classList.toggle('completed');
            }
        }
    }
});