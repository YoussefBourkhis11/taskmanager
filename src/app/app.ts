import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Task } from "./task/task";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Task],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {
  protected readonly title = signal('todolist');

  i : number=0;
  tasks = [
    {id:'1' , title:"learn angular" , done:false},
    {id:'2' , title:"build toDoList App" , done:false},
    {id:'3' , title:"celebrate!" , done:true}
  ];

  addtask(){
    this.tasks.push({id:'4' , title:"new task" , done:false});
}

removeTask(idx:number){
  this.tasks.splice(idx,1)
}

}
