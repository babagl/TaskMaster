import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Task } from '../../../models/task.model';

@Component({
  selector: 'app-task-card',
  templateUrl: './task-card.component.html',
  styleUrls: ['./task-card.component.scss']
})
export class TaskCardComponent {
  @Input() task!: Task;
  @Output() edit = new EventEmitter<Task>();
  @Output() delete = new EventEmitter<string>();
  @Output() toggleStatus = new EventEmitter<string>();

  get isOverdue(): boolean {
    if (this.task.status === 'termine') return false;
    const dueDate = new Date(this.task.dueDate);
    dueDate.setHours(0, 0, 0, 0);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return dueDate < today;
  }

  get isDueToday(): boolean {
    if (this.task.status === 'termine') return false;
    const dueDate = new Date(this.task.dueDate);
    dueDate.setHours(0, 0, 0, 0);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return dueDate.getTime() === today.getTime();
  }

  get statusColor(): string {
    if (this.task.status === 'termine') return 'success';
    if (this.isOverdue) return 'danger';
    if (this.isDueToday) return 'warning';
    return 'primary';
  }

  get dateBadgeClass(): string {
    if (this.task.status === 'termine') return 'date-completed';
    if (this.isOverdue) return 'date-overdue';
    if (this.isDueToday) return 'date-today';
    return 'date-normal';
  }

  onEdit(): void {
    this.edit.emit(this.task);
  }

  onDelete(): void {
    this.delete.emit(this.task.id);
  }

  onToggleStatus(): void {
    this.toggleStatus.emit(this.task.id);
  }
}
