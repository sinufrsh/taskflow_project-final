import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgFor, NgClass, NgIf } from '@angular/common';
import { TaskService } from '../task';
import { StatusFilterPipe } from '../status-filter.pipe';
import { SearchPipe } from '../search.pipe';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [FormsModule, NgFor, NgClass, NgIf, StatusFilterPipe, SearchPipe],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {

  tasks: any[] = [];
  email = '';

  filterStatus = 'ALL';
  searchText = '';

  showModal = false;

  newTask = {
    title: '',
    description: '',
    dueDate: '',
    status: 'TODO'
  };

  isEditMode = false;
  editTaskId: number | null = null;

  constructor(private taskService: TaskService) { }

  ngOnInit() {

    // ✅ DIRECTLY READ FROM LOCAL STORAGE
    this.email = localStorage.getItem("email") || '';

    if (!this.email) {
      alert("Session expired. Please login again.");
      return;
    }

    // ✅ LOAD TASKS IMMEDIATELY
    this.loadTasks();
  }

  loadTasks() {
    this.taskService.getTasks(this.email)
      .subscribe({
        next: (data: any) => this.tasks = data,
        error: err => console.error("Task load error:", err)
      });
  }

  openModal() {
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
    this.resetForm();
  }

  saveTask() {

    // if (!this.newTask.title || !this.newTask.dueDate) {
    //   // alert("Title and Due Date are required");
    //   return;
    // }

    this.taskService.createTask(this.newTask, this.email)
      .subscribe(() => {
        this.closeModal();
        this.loadTasks();
      });
  }

  editTask(task: any) {
    this.isEditMode = true;
    this.editTaskId = task.id;
    this.showModal = true;

    this.newTask = { ...task };
  }

  updateTask() {
    if (!this.editTaskId) return;

    this.taskService.updateTask(this.editTaskId, this.newTask)
      .subscribe(() => {
        this.closeModal();
        this.loadTasks();
        this.resetForm();
      });
  }

  resetForm() {
    this.isEditMode = false;
    this.editTaskId = null;

    this.newTask = {
      title: '',
      description: '',
      dueDate: '',
      status: 'TODO'
    };
  }

  deleteTask(id: number) {
    this.taskService.deleteTask(id)
      .subscribe(() => this.loadTasks());
  }

  updateStatus(task: any) {
    this.taskService.updateTask(task.id, task)
      .subscribe(() => this.loadTasks());
  }

  getCount(status: string) {
    return this.tasks.filter(t => t.status === status).length;
  }
}