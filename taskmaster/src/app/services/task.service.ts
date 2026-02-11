import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Task, TaskFilter, TaskSort } from '../models/task.model';

const STORAGE_KEY = 'taskmaster_tasks';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private tasks: Task[] = [];
  private tasksSubject = new BehaviorSubject<Task[]>([]);
  tasks$ = this.tasksSubject.asObservable();

  constructor() {
    this.loadTasks();
  }

  // Charger les tâches depuis localStorage
  private loadTasks(): void {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        this.tasks = JSON.parse(stored);
        this.tasksSubject.next([...this.tasks]);
      } catch (e) {
        console.error('Erreur lors du chargement des tâches:', e);
        this.tasks = [];
      }
    }
  }

  // Sauvegarder les tâches dans localStorage
  private saveTasks(): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.tasks));
    this.tasksSubject.next([...this.tasks]);
  }

  // Récupérer toutes les tâches
  getAllTasks(): Task[] {
    return [...this.tasks];
  }

  // Ajouter une tâche
  addTask(name: string, description: string, dueDate: string): Task {
    const newTask: Task = {
      id: this.generateId(),
      name: name.trim(),
      description: description.trim(),
      dueDate,
      status: 'en-cours',
      createdAt: new Date().toISOString()
    };
    
    this.tasks.push(newTask);
    this.saveTasks();
    return newTask;
  }

  // Mettre à jour une tâche
  updateTask(id: string, updates: Partial<Omit<Task, 'id' | 'createdAt'>>): Task | null {
    const index = this.tasks.findIndex(t => t.id === id);
    if (index === -1) return null;

    this.tasks[index] = { ...this.tasks[index], ...updates };
    this.saveTasks();
    return this.tasks[index];
  }

  // Supprimer une tâche
  deleteTask(id: string): boolean {
    const index = this.tasks.findIndex(t => t.id === id);
    if (index === -1) return false;

    this.tasks.splice(index, 1);
    this.saveTasks();
    return true;
  }

  // Basculer le statut d'une tâche
  toggleTaskStatus(id: string): Task | null {
    const task = this.tasks.find(t => t.id === id);
    if (!task) return null;

    task.status = task.status === 'en-cours' ? 'termine' : 'en-cours';
    this.saveTasks();
    return task;
  }

  // Filtrer et trier les tâches
  getFilteredAndSortedTasks(filter: TaskFilter, sort: TaskSort, searchQuery: string = ''): Task[] {
    let result = [...this.tasks];

    // Filtrer par statut
    if (filter !== 'toutes') {
      result = result.filter(t => t.status === filter);
    }

    // Filtrer par recherche
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter(t => 
        t.name.toLowerCase().includes(query) || 
        t.description.toLowerCase().includes(query)
      );
    }

    // Trier par date
    result.sort((a, b) => {
      const dateA = new Date(a.dueDate).getTime();
      const dateB = new Date(b.dueDate).getTime();
      return sort === 'date-asc' ? dateA - dateB : dateB - dateA;
    });

    return result;
  }

  // Obtenir les statistiques
  getStats(): { total: number; enCours: number; termines: number } {
    return {
      total: this.tasks.length,
      enCours: this.tasks.filter(t => t.status === 'en-cours').length,
      termines: this.tasks.filter(t => t.status === 'termine').length
    };
  }

  // Générer un ID unique
  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }
}
