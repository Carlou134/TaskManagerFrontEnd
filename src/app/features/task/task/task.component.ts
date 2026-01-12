import { AfterViewInit, Component, ViewChild } from '@angular/core';
import {MatTableDataSource, MatTableModule} from '@angular/material/table';
import { Task } from '../../../core/models/Task';
import { MatPaginator } from '@angular/material/paginator';
import { ListService } from '../../../core/services/task/list.service';
import { MatIcon } from "@angular/material/icon";
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-task',
  standalone: true,
  imports: [MatTableModule, MatIcon, MatButtonModule, RouterLink],
  templateUrl: './task.component.html',
  styleUrl: './task.component.css'
})
export class TaskComponent implements AfterViewInit {
  displayedColumns: string[] = [
    'actions',
    'id',
    'name',
    'description',
    'priority',
    'isCompleted',
    'createDate'
  ]

  dataSource = new MatTableDataSource<Task>([]);

  @ViewChild(MatPaginator) paginator!:MatPaginator;

  constructor(private taskService:ListService){}

  ngAfterViewInit(): void {
    this.loadTasks();
  }

  loadTasks(): void {
    this.taskService.listTasks().subscribe({
      next: tasks => {
        this.dataSource.data = tasks;
        this.dataSource.paginator = this.paginator;
      },
      error: err => {
        console.log(err);
      }
    })
  }
}
