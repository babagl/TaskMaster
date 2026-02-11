import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Task } from '../../../models/task.model';

@Component({
  selector: 'app-task-form',
  templateUrl: './task-form.component.html',
  styleUrls: ['./task-form.component.scss']
})
export class TaskFormComponent {
  @Input() task: Task | null = null;
  @Output() submitTask = new EventEmitter<{ name: string; description: string; dueDate: string }>();
  @Output() cancel = new EventEmitter<void>();

  name = '';
  description = '';
  dueDate = '';
  errors: { name?: string; description?: string; dueDate?: string } = {};

  ngOnInit(): void {
    if (this.task) {
      this.name = this.task.name;
      this.description = this.task.description;
      this.dueDate = this.task.dueDate;
    }
  }

  validate(): boolean {
    this.errors = {};
    let isValid = true;

    if (!this.name.trim()) {
      this.errors.name = 'Le nom est obligatoire';
      isValid = false;
    }

    if (!this.description.trim()) {
      this.errors.description = 'La description est obligatoire';
      isValid = false;
    }

    if (!this.dueDate) {
      this.errors.dueDate = 'La date d\'échéance est obligatoire';
      isValid = false;
    } else {
      const selectedDate = new Date(this.dueDate);
      selectedDate.setHours(0, 0, 0, 0);
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      if (selectedDate < today) {
        this.errors.dueDate = 'La date doit être supérieure ou égale à aujourd\'hui';
        isValid = false;
      }
    }

    return isValid;
  }

  onSubmit(): void {
    if (this.validate()) {
      this.submitTask.emit({
        name: this.name.trim(),
        description: this.description.trim(),
        dueDate: this.dueDate
      });
      
      if (!this.task) {
        this.resetForm();
      }
    }
  }

  onCancel(): void {
    this.cancel.emit();
  }

  private resetForm(): void {
    this.name = '';
    this.description = '';
    this.dueDate = '';
    this.errors = {};
  }

  get isEditing(): boolean {
    return !!this.task;
  }

  get submitLabel(): string {
    return this.isEditing ? 'Enregistrer' : 'Ajouter';
  }

  get title(): string {
    return this.isEditing ? 'Modifier la tâche' : 'Nouvelle tâche';
  }
}
