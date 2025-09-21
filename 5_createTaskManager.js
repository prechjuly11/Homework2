// Exercise 5: Create Task Manager Function (Async)
// Objective: Write an async function that creates a task manager object with validation


function createTaskManager(name) {
    return new Promise((resolve, reject) => {
    setTimeout(() => {

        //check name validity after triming
        if (typeof name !== 'string' || name.trim() === '') {

            //promise return reject if the input is invalid
            return reject(new Error('Invalid name: must be a non-empty string'));
        }

        name = name.trim();

        const taskManager = {
            name,
            tasks: [],

            //add task method
            addTask(task) {
                //check input validity
                if (typeof task !== 'string' || task.trim() === '') {
                    return false;
                }

            //push trim task to array tasks
            this.tasks.push(task.trim());
                return true;
            },

            //get task method
            getTasks() {
                //return a copy of the tasks array
                return [...this.tasks];
            }
        };
        
        //resolve promise for valid input
        resolve(taskManager);
        }, 100);
    });
}

module.exports = createTaskManager;