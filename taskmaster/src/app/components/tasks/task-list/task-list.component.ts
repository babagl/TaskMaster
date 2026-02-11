import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Task, TaskFilter, TaskSort } from '../../../models/task.model';

@Component({
  selector: 'app-task-list',
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.scss']
})
export class TaskListComponent {
  @Input() tasks: Task[] = [];
  @Input() allTasks: Task[] = [];
  @Input() filter: TaskFilter = 'toutes';
  @Input() sort: TaskSort = 'date-asc';
  @Input() stats = { total: 0, enCours: 0, termines: 0 };
  
  @Output() filterChange = new EventEmitter<TaskFilter>();
  @Output() sortChange = new EventEmitter<TaskSort>();
  @Output() edit = new EventEmitter<Task>();
  @Output() delete = new EventEmitter<string>();
  @Output() toggleStatus = new EventEmitter<string>();

  searchQuery = '';

  get filteredTasks(): Task[] {
    if (!this.searchQuery.trim()) {
      return this.tasks;
    }
    
    const query = this.searchQuery.toLowerCase().trim();
    return this.tasks.filter(t => 
      t.name.toLowerCase().includes(query) || 
      t.description.toLowerCase().includes(query)
    );
  }

   trackByTaskId(index: number, task: Task): string {
    return task.id;
  }

  get hasActiveFilters(): boolean {
    return this.filter !== 'toutes' || this.searchQuery.trim() !== '';
  }

  setFilter(filter: TaskFilter): void {
    this.filterChange.emit(filter);
  }

  setSort(sort: TaskSort): void {
    this.sortChange.emit(sort);
  }

  clearFilters(): void {
    this.filter = 'toutes';
    this.searchQuery = '';
    this.filterChange.emit('toutes');
  }

  onEdit(task: Task): void {
    this.edit.emit(task);
  }

  onDelete(id: string): void {
    this.delete.emit(id);
  }

  onToggleStatus(id: string): void {
    this.toggleStatus.emit(id);
  }
}
