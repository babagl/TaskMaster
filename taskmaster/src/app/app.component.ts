import { Component, OnInit } from '@angular/core';
import { Task, TaskFilter, TaskSort } from './models/task.model';
import { TaskService } from './services/task.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'TaskMaster';
  
  tasks: Task[] = [];
  allTasks: Task[] = [];
  filter: TaskFilter = 'toutes';
  sort: TaskSort = 'date-asc';
  stats = { total: 0, enCours: 0, termines: 0 };
  
  showAddModal = false;
  editingTask: Task | null = null;
  deletingTaskId: string | null = null;
  
  toastMessage = '';
  toastType: 'success' | 'info' | 'error' = 'success';
  showToast = false;

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(): void {
    this.allTasks = this.taskService.getAllTasks();
    this.updateFilteredTasks();
    this.stats = this.taskService.getStats();
  }

  updateFilteredTasks(): void {
    this.tasks = this.taskService.getFilteredAndSortedTasks(this.filter, this.sort);
  }

  onFilterChange(filter: TaskFilter): void {
    this.filter = filter;
    this.updateFilteredTasks();
  }

  onSortChange(sort: TaskSort): void {
    this.sort = sort;
    this.updateFilteredTasks();
  }

  openAddModal(): void {
    this.showAddModal = true;
  }

  closeAddModal(): void {
    this.showAddModal = false;
  }

  onAddTask(taskData: { name: string; description: string; dueDate: string }): void {
    this.taskService.addTask(taskData.name, taskData.description, taskData.dueDate);
    this.loadTasks();
    this.closeAddModal();
    this.showNotification('Tâche ajoutée avec succès !', 'success');
  }

  onEditTask(task: Task): void {
    this.editingTask = task;
  }

  closeEditModal(): void {
    this.editingTask = null;
  }

  onUpdateTask(taskData: { name: string; description: string; dueDate: string }): void {
    if (this.editingTask) {
      this.taskService.updateTask(this.editingTask.id, taskData);
      this.loadTasks();
      this.closeEditModal();
      this.showNotification('Tâche modifiée avec succès !', 'success');
    }
  }

  confirmDelete(id: string): void {
    this.deletingTaskId = id;
  }

  cancelDelete(): void {
    this.deletingTaskId = null;
  }

  onDeleteTask(): void {
    if (this.deletingTaskId) {
      this.taskService.deleteTask(this.deletingTaskId);
      this.loadTasks();
      this.deletingTaskId = null;
      this.showNotification('Tâche supprimée avec succès !', 'success');
    }
  }

  onToggleStatus(id: string): void {
    const task = this.taskService.toggleTaskStatus(id);
    this.loadTasks();
    if (task) {
      const status = task.status === 'en-cours' ? 'en cours' : 'terminée';
      this.showNotification(`Tâche marquée comme ${status}`, 'info');
    }
  }

  showNotification(message: string, type: 'success' | 'info' | 'error'): void {
    this.toastMessage = message;
    this.toastType = type;
    this.showToast = true;
    
    setTimeout(() => {
      this.showToast = false;
    }, 3000);
  }
}
