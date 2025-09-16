import { TaskService } from './../../service/task.service';
import { Task } from './../../model/task';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './task-form.component.html',
  styleUrls: ['./task-form.component.css'],
})
export class TaskFormComponent {

  private fb = inject(FormBuilder);
  private TaskService = inject(TaskService);
  private router = inject(Router);

  id: number | null = null;

  taskForm = this.fb.group({
    id: [null as number | null],
    title: ['', Validators.required],
    description: [''],
    responsible: ['', Validators.required],
    dueDate: ['', Validators.required],
    status: ['PENDING', Validators.required],
  });

  onSubmit(): void {
    if (this.taskForm.invalid) return;

    const Task: Task = this.taskForm.value as Task;

    if (this.id) {
      console.log("Executa a atualização")
    } else {
      console.log("Executa a inserção")
    }

    const task: Task = this.taskForm.value as Task;

    if (this.id) {
      // Edição
      this.TaskService.editTask(this.id, task).subscribe({
        next: (updatedTask) => {
          alert('Tarefa atualizada com sucesso ' + updatedTask);
          this.taskForm.reset();
        },
        error: (err) => {
          alert('Erro ao atualizar a tarefa ' + err);
        }
      });
    } else {
      // Criação
      this.TaskService.createTask(task).subscribe({
        next: (createdTask) => {
          alert('Tarefa criada com sucesso ' + createdTask);
          this.taskForm.reset();
        },
        error: (err) => {
          alert('Erro ao criar a tarefa ' + err);
        }
      });
    }
    this.router.navigate(['/tasks']);
  }
}
