import React, {useState,useEffect}from 'react'
import "./App.css"
import TaskForm from './components/TaskForm';
import TaskColoumn from './components/TaskColoumn';
import Todo from './assets/direct-hit.png'
import Done from './assets/check-mark-button.png'
import Doing from './assets/glowing-star.png'

const oldTasks =localStorage.getItem('tasks');
console.log(oldTasks);

const App = () => {
  const [tasks,setTasks] = useState(JSON.parse(oldTasks) || []);
  const [activeCard,setActiveCard] = useState(null);
  useEffect(() => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
 }, [tasks]);
  const handleDelete = (taskIndex) =>{
  const newTasks = tasks.filter((task,index)=>index!==taskIndex);
  setTasks(newTasks);
 }

 const onDrop = (status,position)=>{
 console.log(`${activeCard}  is going to placed into ${status} and at the poistion ${position}`);
 if(activeCard==null || activeCard === undefined)return;

 const taskToMove = tasks[activeCard];
 const updatedTasks = tasks.filter((task,index)=>index !==activeCard)
 
 updatedTasks.splice(position,0,{
  ...taskToMove,
  status : status
 })

 setTasks(updatedTasks);
 }

  return (
    <div className='app'>
    <TaskForm setTasks = {setTasks}/>
    <main className='app_main'>
      <TaskColoumn name = 'To do' img = {Todo} tasks={tasks} status="todo" 
      handleDelete={handleDelete} setActiveCard={setActiveCard} onDrop ={onDrop}/>
      <TaskColoumn name = 'Doing' img ={Doing} tasks ={tasks} status ="doing" 
      handleDelete={handleDelete} setActiveCard={setActiveCard} onDrop ={onDrop}/>
      <TaskColoumn name = 'Done' img ={Done} tasks={tasks} status ="done" 
      handleDelete={handleDelete} setActiveCard={setActiveCard} onDrop ={onDrop}/>
    </main>
    </div>
  )
}
export default App;

