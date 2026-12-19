const tasks = [];
const completedTask = [];
let completedTaskCount = [];
const arrayDescription =[];

function setTask (newTask, description) {
  const task = {
    title: newTask,
    description: description,
    isCompleted: false,
    createdDate: new Date(),
    completedDate: null
};
  tasks.push(task);
  
  return task;
}



function showTask () {
  tasks.forEach((task) => {
    console.log(task.title);
    console.log(task.description);
    console.log(task.isCompleted);
    console.log(task.createdDate);
    console.log(task.completedDate);

  });
}

function completeTask(index) {
  
  tasks[index].isCompleted = true;
  tasks[index].completedDate = new Date();

  completedTaskCount.push(tasks[index].title);

  return tasks[index].title;
}


function deleteTask(index) {
  if (tasks[index].isCompleted === false) {
    const answer = confirm ('Таска еще не выполнена, удалить?');
    if (answer) {
      tasks.splice(index, 1);
    }else {
      return;
    }
  }else {
    tasks.splice (index,1);
  }
}

function clearTask() {
  tasks.splice(0, tasks.length)
  return tasks;
}

function getTaskDescriptions () {
  return tasks.map((task) => {
    return task.description
  });
}

function getLongTasks () {
  return tasks.filter((task) => {
    return task.title.length > 10;
  })
}

function getTaskByDateRange(startDate, endDate, isCompleted = false) {
  if (isCompleted === true) {
    return tasks.filter((task) => {
      return task.title;
    })
  } 
  return tasks.filter((task) => {
    return task.createdDate > startDate || task.completedDate < endDate;
  });
}



console.log(tasks)
