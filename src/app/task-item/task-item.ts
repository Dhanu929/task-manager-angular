import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-task-item',
  standalone: true,
  templateUrl: './task-item.html',
  styleUrls: ['./task-item.css']
})
export class TaskItemComponent {

  @Input() task!: string;
  @Output() deleteTask = new EventEmitter<void>();

  remove() {
    this.deleteTask.emit();
  }
}
