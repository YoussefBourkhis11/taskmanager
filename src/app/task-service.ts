import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  
  tasks = [
    {title:"learn angular" , done:false},
    {title:"build toDoList App" , done:false},
    {title:"celebrate test!" , done:true}
  ];

  getTasks(){
  return this.tasks;
}

addnewTask(title:string){
  this.tasks.push({title, done: false});
}

removeTask(ind:number){
  this.tasks.splice(ind,1);
}



}