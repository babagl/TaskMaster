# TaskMaster - Application de Gestion de Tâches (Angular)

![Angular](https://img.shields.io/badge/Angular-17.0-red?style=for-the-badge&logo=angular)
![TypeScript](https://img.shields.io/badge/TypeScript-5.2-blue?style=for-the-badge&logo=typescript)
![SCSS](https://img.shields.io/badge/SCSS-Styles-pink?style=for-the-badge&logo=sass)

> **Projet Master SUP'INFO 2023/2024** - Application web de gestion de tâches développée avec **Angular 17**.

---

## 📋 Table des matières

- [Aperçu](#-aperçu)
- [Fonctionnalités](#-fonctionnalités)
- [Technologies utilisées](#-technologies-utilisées)
- [Architecture Angular](#-architecture-angular)
- [Installation](#-installation)
- [Utilisation](#-utilisation)
- [Structure du projet](#-structure-du-projet)
- [Composants](#-composants)
- [Services](#-services)
- [Pipes](#-pipes)
- [Directives](#-directives)
- [Validation](#-validation)
- [Auteur](#-auteur)

---

## 🎯 Aperçu

**TaskMaster** est une application web moderne et intuitive permettant de gérer efficacement vos tâches quotidiennes. Développée avec **Angular 17** et **TypeScript**, elle met en pratique tous les concepts fondamentaux du framework Angular.

### ✨ Points forts

- 🎨 **Design moderne** avec interface épurée et animations fluides
- 📱 **Responsive** - Fonctionne parfaitement sur desktop, tablette et mobile
- 💾 **Persistance des données** via localStorage
- ⚡ **Architecture modulaire** avec composants réutilisables
- 🎯 **Directives Angular** - `*ngIf`, `*ngFor`, `ngClass`, `ngStyle`
- 🔄 **Data Binding** - Interpolation, Property Binding, Event Binding, Two-way Binding
- 📤 **Communication** - `@Input`, `@Output`, `EventEmitter`
- 🛠️ **Services et Injection de dépendances**
- 🎭 **Pipes personnalisés** pour le formatage des données

---

## 🚀 Fonctionnalités

### ✅ Gestion des tâches

| Fonctionnalité | Description |
|----------------|-------------|
| **Ajouter une tâche** | Créez une nouvelle tâche avec nom, description et date d'échéance |
| **Modifier une tâche** | Modifiez les détails d'une tâche existante |
| **Supprimer une tâche** | Supprimez définitivement une tâche avec confirmation |
| **Marquer comme terminée** | Cochez une tâche pour indiquer qu'elle est terminée |

### 🔍 Filtrage et Tri

- **Filtrer par statut** : Toutes / En cours / Terminées
- **Recherche** : Recherchez par nom ou description
- **Tri par date** : Croissant ou décroissant

### 📊 Tableau de bord

Visualisez vos statistiques en temps réel :
- Nombre total de tâches
- Tâches en cours
- Tâches terminées
- Taux de complétion avec barre de progression

### 🔔 Notifications

Notifications toast pour chaque action :
- ✅ Tâche ajoutée
- ✏️ Tâche modifiée
- 🗑️ Tâche supprimée
- ✔️ Statut mis à jour

---

## 🛠️ Technologies utilisées

### Framework et Langages

| Technologie | Version | Description |
|-------------|---------|-------------|
| **Angular** | 17.x | Framework frontend de Google |
| **TypeScript** | 5.2.x | Superset JavaScript avec typage |
| **RxJS** | 7.8.x | Programmation réactive |
| **SCSS** | - | Préprocesseur CSS |

### Concepts Angular utilisés

| Concept | Utilisation |
|---------|-------------|
| **Components** | Architecture basée sur des composants réutilisables |
| **Modules** | Organisation modulaire de l'application (`AppModule`) |
| **Services** | Gestion de la logique métier (`TaskService`) |
| **Dependency Injection** | Injection de dépendances via constructeurs |
| **Directives Structurelles** | `*ngIf`, `*ngFor` pour le contrôle du DOM |
| **Directives d'Attribut** | `ngClass`, `ngStyle` pour les styles dynamiques |
| **Pipes** | Formatage des données avec pipes personnalisés |
| **Data Binding** | Interpolation `{{ }}`, Property Binding `[ ]`, Event Binding `( )`, Two-way Binding `[( )]` |
| **EventEmitter** | Communication parent-enfant avec `@Output` |
| **Input/Output** | Passage de données entre composants avec `@Input` et `@Output` |

---

## 🏗️ Architecture Angular

```
┌─────────────────────────────────────────────────────────────┐
│                         AppModule                             │
│                    (Module racine)                            │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  Déclarations: AppComponent, TaskFormComponent,     │   │
│  │                TaskCardComponent, TaskListComponent,│   │
│  │                StatsCardsComponent, Pipes...        │   │
│  │  Imports: BrowserModule, FormsModule                │   │
│  │  Providers: TaskService                             │   │
│  │  Bootstrap: AppComponent                            │   │
│  └─────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                      AppComponent                             │
│                    (Composant racine)                         │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────┐  │
│  │ @Input()    │  │ @Output()   │  │ Services injectés   │  │
│  │ stats       │  │ filterChange│  │ - TaskService       │  │
│  │ tasks       │  │ sortChange  │  │                     │  │
│  │ filter      │  │ edit        │  │ Méthodes:           │  │
│  │ sort        │  │ delete      │  │ - loadTasks()       │  │
│  │             │  │ toggleStatus│  │ - onAddTask()       │  │
│  │             │  │             │  │ - onUpdateTask()    │  │
│  │             │  │             │  │ - onDeleteTask()    │  │
│  └─────────────┘  └─────────────┘  └─────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                              │
        ┌─────────────────────┼─────────────────────┐
        │                     │                     │
        ▼                     ▼                     ▼
┌──────────────┐    ┌──────────────┐    ┌──────────────────┐
│ TaskForm     │    │ TaskList     │    │ StatsCards       │
│ Component    │    │ Component    │    │ Component        │
├──────────────┤    ├──────────────┤    ├──────────────────┤
│ @Input()     │    │ @Input()     │    │ @Input()         │
│ - task       │    │ - tasks      │    │ - total          │
│              │    │ - filter     │    │ - enCours        │
│ @Output()    │    │ - sort       │    │ - termines       │
│ - submitTask │    │ - stats      │    │                  │
│ - cancel     │    │              │    │                  │
│              │    │ @Output()    │    │                  │
│ Validation:  │    │ - filterChange│   │                  │
│ - name req   │    │ - sortChange │    │                  │
│ - desc req   │    │ - edit       │    │                  │
│ - date req   │    │ - delete     │    │                  │
│ - date >=    │    │ - toggleStatus│   │                  │
│   today      │    │              │    │                  │
└──────────────┘    └──────┬───────┘    └──────────────────┘
                           │
                    ┌──────┴──────┐
                    │             │
                    ▼             ▼
            ┌────────────┐ ┌─────────────┐
            │ TaskCard   │ │ Filtres &   │
            │ Component  │ │ Recherche   │
            └────────────┘ └─────────────┘

┌─────────────────────────────────────────────────────────────┐
│                      TaskService                              │
│              (Injectable - providedIn: 'root')                │
├─────────────────────────────────────────────────────────────┤
│ Propriétés:                                                 │
│ - tasks: Task[]                                             │
│ - tasksSubject: BehaviorSubject<Task[]>                     │
│ - tasks$: Observable<Task[]>                                │
├─────────────────────────────────────────────────────────────┤
│ Méthodes:                                                   │
│ - loadTasks()        → Charge depuis localStorage           │
│ - saveTasks()        → Sauvegarde dans localStorage         │
│ - getAllTasks()      → Retourne toutes les tâches           │
│ - addTask()          → Ajoute une nouvelle tâche            │
│ - updateTask()       → Met à jour une tâche existante       │
│ - deleteTask()       → Supprime une tâche                   │
│ - toggleTaskStatus() → Bascule le statut                    │
│ - getFilteredAndSortedTasks() → Filtre et trie              │
│ - getStats()         → Retourne les statistiques            │
└─────────────────────────────────────────────────────────────┘
```

---

## 📦 Installation

### Prérequis

- **Node.js** >= 18.0.0
- **npm** >= 9.0.0
- **Angular CLI** >= 17.0.0

### Installation d'Angular CLI

```bash
npm install -g @angular/cli@17
```

### Étapes d'installation

1. **Cloner le projet**

```bash
git clone <url-du-repository>
cd taskmaster
```

2. **Installer les dépendances**

```bash
npm install
```

3. **Lancer le serveur de développement**

```bash
ng serve
```

4. **Ouvrir l'application**

Rendez-vous sur [http://localhost:4200](http://localhost:4200)

### Build de production

```bash
ng build --configuration production
```

Les fichiers de production seront générés dans le dossier `dist/taskmaster/`.

---

## 💡 Utilisation

### Créer une tâche

1. Cliquez sur le bouton **"Nouvelle tâche"** en haut à droite
2. Remplissez le formulaire :
   - **Nom** (obligatoire) - Titre de la tâche
   - **Description** (obligatoire) - Détails de la tâche
   - **Date d'échéance** (obligatoire) - Doit être supérieure ou égale à aujourd'hui
3. Cliquez sur **"Ajouter"**

### Modifier une tâche

1. Survolez la tâche souhaitée
2. Cliquez sur l'icône **crayon** 📝
3. Modifiez les informations
4. Cliquez sur **"Enregistrer"**

### Supprimer une tâche

1. Survolez la tâche souhaitée
2. Cliquez sur l'icône **poubelle** 🗑️
3. Confirmez la suppression

### Marquer comme terminée

- Cliquez sur la **case à cocher** à gauche du titre de la tâche

### Filtrer les tâches

Utilisez les boutons de filtre rapide :
- **Toutes** - Affiche toutes les tâches
- **En cours** - Affiche uniquement les tâches en cours
- **Terminées** - Affiche uniquement les tâches terminées

### Rechercher

Tapez dans la barre de recherche pour filtrer par nom ou description.

---

## 📁 Structure du projet

```
taskmaster/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   └── tasks/
│   │   │       ├── task-form/              # Formulaire d'ajout/édition
│   │   │       │   ├── task-form.component.ts      ← @Input, @Output, validation
│   │   │       │   ├── task-form.component.html    ← Template avec ngModel
│   │   │       │   └── task-form.component.scss
│   │   │       ├── task-card/              # Carte de tâche individuelle
│   │   │       │   ├── task-card.component.ts      ← @Input, @Output
│   │   │       │   ├── task-card.component.html    ← *ngIf, ngClass
│   │   │       │   └── task-card.component.scss
│   │   │       ├── task-list/              # Liste des tâches avec filtres
│   │   │       │   ├── task-list.component.ts      ← Logique de filtrage
│   │   │       │   ├── task-list.component.html    ← *ngFor, filtres
│   │   │       │   └── task-list.component.scss
│   │   │       └── stats-cards/            # Cartes de statistiques
│   │   │           ├── stats-cards.component.ts    ← @Input
│   │   │           ├── stats-cards.component.html
│   │   │           └── stats-cards.component.scss
│   │   ├── models/
│   │   │   └── task.model.ts               # Interfaces TypeScript
│   │   │       ← Task, TaskFilter, TaskSort
│   │   ├── pipes/
│   │   │   ├── status.pipe.ts              # Pipe pour les statuts
│   │   │   │   ← StatusLabelPipe, StatusIconPipe
│   │   │   └── date-format.pipe.ts         # Pipe pour les dates
│   │   │       ← DateFormatPipe, DateStatusPipe
│   │   ├── services/
│   │   │   └── task.service.ts             # Service de gestion des tâches
│   │   │       ← @Injectable, localStorage, RxJS
│   │   ├── app.component.ts                # Composant principal
│   │   ├── app.component.html              # Template principal
│   │   ├── app.component.scss              # Styles du composant
│   │   └── app.module.ts                   # Module principal
│   │       ← Déclarations, Imports, Providers, Bootstrap
│   ├── assets/                             # Fichiers statiques
│   ├── index.html                          # HTML principal
│   ├── main.ts                             # Point d'entrée
│   │   ← platformBrowserDynamic, bootstrapModule
│   ├── styles.scss                         # Styles globaux
│   └── favicon.ico
├── angular.json                            # Configuration Angular CLI
├── package.json                            # Dépendances
├── tsconfig.json                           # Configuration TypeScript
└── README.md                               # Documentation
```

---

## 🧩 Composants

### AppComponent

**Sélecteur** : `app-root`

Composant racine de l'application. Gère l'état global et coordonne les autres composants.

```typescript
export class AppComponent implements OnInit {
  tasks: Task[] = [];           // ← Liste des tâches filtrées
  allTasks: Task[] = [];        // ← Toutes les tâches
  filter: TaskFilter = 'toutes'; // ← Filtre actuel
  sort: TaskSort = 'date-asc';   // ← Ordre de tri
  showAddModal = false;          // ← Affichage modal ajout
  editingTask: Task | null;      // ← Tâche en édition
  
  constructor(private taskService: TaskService) {} // ← Injection de dépendances
  
  ngOnInit(): void { this.loadTasks(); }
  
  onAddTask(data): void { /* ... */ }
  onUpdateTask(data): void { /* ... */ }
  onDeleteTask(): void { /* ... */ }
  onToggleStatus(id): void { /* ... */ }
}
```

### TaskFormComponent

**Sélecteur** : `app-task-form`

Formulaire d'ajout et d'édition de tâches avec validation.

**Inputs** :
```typescript
@Input() task: Task | null = null;  // ← Tâche à éditer (optionnel)
```

**Outputs** :
```typescript
@Output() submitTask = new EventEmitter<{ name: string; description: string; dueDate: string }>();
@Output() cancel = new EventEmitter<void>();
```

**Validation** :
- Nom requis (non vide)
- Description requise (non vide)
- Date requise et >= aujourd'hui

```typescript
validate(): boolean {
  this.errors = {};
  if (!this.name.trim()) {
    this.errors.name = 'Le nom est obligatoire';
  }
  // ... validation des autres champs
  return Object.keys(this.errors).length === 0;
}
```

### TaskCardComponent

**Sélecteur** : `app-task-card`

Affichage d'une tâche individuelle avec indicateurs visuels.

**Inputs** :
```typescript
@Input() task!: Task;  // ← Tâche à afficher (obligatoire)
```

**Outputs** :
```typescript
@Output() edit = new EventEmitter<Task>();
@Output() delete = new EventEmitter<string>();
@Output() toggleStatus = new EventEmitter<string>();
```

**Propriétés calculées** :
```typescript
get isOverdue(): boolean { /* Date dépassée ? */ }
get isDueToday(): boolean { /* Date = aujourd'hui ? */ }
get statusColor(): string { /* Couleur selon statut */ }
```

### TaskListComponent

**Sélecteur** : `app-task-list`

Liste des tâches avec filtres, recherche et tri.

**Inputs** :
```typescript
@Input() tasks: Task[] = [];
@Input() allTasks: Task[] = [];
@Input() filter: TaskFilter = 'toutes';
@Input() sort: TaskSort = 'date-asc';
@Input() stats = { total: 0, enCours: 0, termines: 0 };
```

**Outputs** :
```typescript
@Output() filterChange = new EventEmitter<TaskFilter>();
@Output() sortChange = new EventEmitter<TaskSort>();
@Output() edit = new EventEmitter<Task>();
@Output() delete = new EventEmitter<string>();
@Output() toggleStatus = new EventEmitter<string>();
```

### StatsCardsComponent

**Sélecteur** : `app-stats-cards`

Affichage des statistiques sous forme de cartes avec barre de progression.

**Inputs** :
```typescript
@Input() total = 0;
@Input() enCours = 0;
@Input() termines = 0;
```

**Propriété calculée** :
```typescript
get completionRate(): number {
  return this.total > 0 ? Math.round((this.termines / this.total) * 100) : 0;
}
```

---

## 🛠️ Services

### TaskService

**Décorateur** : `@Injectable({ providedIn: 'root' })`

Service de gestion des tâches avec persistance localStorage et programmation réactive RxJS.

```typescript
@Injectable({ providedIn: 'root' })
export class TaskService {
  private tasks: Task[] = [];
  private tasksSubject = new BehaviorSubject<Task[]>([]);
  tasks$ = this.tasksSubject.asObservable();  // ← Observable pour la réactivité
  
  constructor() {
    this.loadTasks();  // ← Chargement au démarrage
  }
  
  // CRUD Operations
  addTask(name, description, dueDate): Task { /* ... */ }
  updateTask(id, updates): Task | null { /* ... */ }
  deleteTask(id): boolean { /* ... */ }
  toggleTaskStatus(id): Task | null { /* ... */ }
  
  // Filtrage et tri
  getFilteredAndSortedTasks(filter, sort, search): Task[] { /* ... */ }
  
  // Statistiques
  getStats(): { total, enCours, termines } { /* ... */ }
  
  // Persistence
  private loadTasks(): void { /* localStorage.getItem */ }
  private saveTasks(): void { /* localStorage.setItem */ }
}
```

**Stockage localStorage** :

```typescript
const STORAGE_KEY = 'taskmaster_tasks';
```

Format des données :
```json
[
  {
    "id": "unique-id",
    "name": "Nom de la tâche",
    "description": "Description",
    "dueDate": "2024-12-31",
    "status": "en-cours",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
]
```

---

## 🎭 Pipes

### StatusLabelPipe

Transforme le statut technique en label lisible.

```typescript
@Pipe({ name: 'statusLabel' })
export class StatusLabelPipe implements PipeTransform {
  transform(status: 'en-cours' | 'termine'): string {
    return status === 'en-cours' ? 'En cours' : 'Terminée';
  }
}
```

**Utilisation** :
```html
<span>{{ task.status | statusLabel }}</span>
<!-- Affiche: "En cours" ou "Terminée" -->
```

### DateFormatPipe

Formate la date avec indication temporelle relative.

```typescript
@Pipe({ name: 'formatDate' })
export class DateFormatPipe implements PipeTransform {
  transform(dateString: string): string {
    // Retourne: "31 déc. 2024"
    // Ou avec indication: "31 déc. 2024 (Aujourd'hui)"
    // Ou: "31 déc. 2024 (En retard)"
  }
}
```

**Utilisation** :
```html
<span>{{ task.dueDate | formatDate }}</span>
<!-- Affiche: "31 déc. 2024 (Aujourd'hui)" -->
```

---

## 🎯 Directives

### Directives Structurelles

#### *ngIf

Affichage conditionnel d'éléments.

```html
<!-- Modal conditionnel -->
<div class="modal" *ngIf="showAddModal">
  <app-task-form></app-task-form>
</div>

<!-- Message si liste vide -->
<div class="empty-state" *ngIf="tasks.length === 0">
  <p>Aucune tâche</p>
</div>
```

#### *ngFor

Itération sur une collection.

```html
<!-- Liste des tâches -->
<app-task-card 
  *ngFor="let task of tasks; trackBy: trackByTaskId"
  [task]="task"
  (edit)="onEditTask($event)">
</app-task-card>

<!-- Boutons de filtre -->
<button 
  *ngFor="let filterOption of filterOptions"
  (click)="setFilter(filterOption.value)">
  {{ filterOption.label }}
</button>
```

### Directives d'Attribut

#### ngClass

Application conditionnelle de classes CSS.

```html
<!-- Classe selon le statut -->
<div class="task-card" [ngClass]="{ 'completed': task.status === 'termine' }">
  
<!-- Classe dynamique -->
<button 
  [ngClass]="{ 
    'btn-primary': filter === 'toutes',
    'btn-secondary': filter !== 'toutes' 
  }">
  Toutes
</button>

<!-- Classe avec condition -->
<div class="status-bar" [ngClass]="statusColor"></div>
```

#### ngStyle

Application dynamique de styles inline.

```html
<!-- Largeur de barre de progression -->
<div class="progress-fill" [ngStyle]="{ 'width.%': completionRate }"></div>
```

---

## 🔄 Data Binding

### Interpolation

```html
<h1>{{ title }}</h1>
<p>{{ task.name }}</p>
<span>{{ stats.total }}</span>
```

### Property Binding

```html
<!-- Liaison de propriétés -->
<input [value]="task.name">
<div [class.completed]="task.status === 'termine'">
<div [ngClass]="statusColor">
```

### Event Binding

```html
<!-- Liaison d'événements -->
<button (click)="openAddModal()">Ajouter</button>
<input (input)="onSearch($event)">
<form (submit)="onSubmit($event)">
```

### Two-way Binding

```html
<!-- Liaison bidirectionnelle -->
<input [(ngModel)]="searchQuery">
<textarea [(ngModel)]="task.description"></textarea>
<select [(ngModel)]="sort">
```

---

## 🔒 Validation

### Règles de validation

| Champ | Règle | Message d'erreur |
|-------|-------|------------------|
| **Nom** | Obligatoire, non vide | "Le nom est obligatoire" |
| **Description** | Obligatoire, non vide | "La description est obligatoire" |
| **Date** | Obligatoire, >= aujourd'hui | "La date doit être supérieure ou égale à aujourd'hui" |

### Implémentation

```typescript
validate(): boolean {
  const errors: { name?: string; description?: string; dueDate?: string } = {};
  
  if (!this.name.trim()) {
    errors.name = 'Le nom est obligatoire';
  }
  
  if (!this.description.trim()) {
    errors.description = 'La description est obligatoire';
  }
  
  if (!this.dueDate) {
    errors.dueDate = 'La date d\'échéance est obligatoire';
  } else {
    const selectedDate = new Date(this.dueDate);
    selectedDate.setHours(0, 0, 0, 0);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
      errors.dueDate = 'La date doit être supérieure ou égale à aujourd\'hui';
    }
  }
  
  this.errors = errors;
  return Object.keys(errors).length === 0;
}
```

---

## 🎨 Design System

### Couleurs

| Couleur | Variable | Utilisation |
|---------|----------|-------------|
| **Indigo** | `#6366f1` | Primaire - Boutons, liens |
| **Violet** | `#8b5cf6` | Secondaire - Gradients |
| **Emerald** | `#10b981` | Succès - Tâches terminées |
| **Amber** | `#f59e0b` | Avertissement - Échéance proche |
| **Red** | `#ef4444` | Danger - En retard |

### Typographie

- **Police** : Inter (Google Fonts)
- **Tailles** : 0.75rem - 1.75rem
- **Poids** : 400 (normal), 500 (medium), 600 (semibold), 700 (bold)

---

## 🌐 Compatibilité

| Navigateur | Version minimale | Support |
|------------|------------------|---------|
| Chrome | 90+ | ✅ Complet |
| Firefox | 88+ | ✅ Complet |
| Safari | 14+ | ✅ Complet |
| Edge | 90+ | ✅ Complet |

---

## 👨‍💻 Auteur

**Projet Master SUP'INFO 2023/2024**

Développé dans le cadre du cours de développement web avec Angular.

---

## 📄 Licence

Ce projet est destiné à des fins éducatives.

---

<p align="center">
  Fait avec ❤️ et Angular pour SUP'INFO
</p>
