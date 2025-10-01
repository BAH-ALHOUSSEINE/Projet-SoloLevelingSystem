import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router'
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'study-session',
  templateUrl: './studySession.component.html',
  styleUrls: ['./studySession.component.css'],
  imports: [CommonModule,FormsModule]
})
export class StudySessionComponent implements OnInit {
  tasks = [
    { name: 'Comprehensive Study Session', checkboxId: 'exam-checkbox' },
    { name: 'Study and Review', checkboxId: 'exam-checkbox' },
    { name: 'Prepare for Exam', checkboxId: 'exam-checkbox' }
  ];
  constructor(
      private router: Router,
    ) {}
  newSessionName: string = '';
  isPomodoroOpen: boolean = false;
  showNotification: boolean = false;
  currentTask: string = '';
  timerDisplay: string = '50:00';
  private timer: any;
  private totalDuration = 3000; // 50 minutes in seconds
  private isRunning: boolean = false;
  private startTime!: number;

  ngOnInit(): void {
    this.checkForNewDay();
  }
  goToStatus(): void{ 
    this.router.navigate(['/status']);
  }
  openPomodoro(taskName: string, checkboxId: string): void {
    this.currentTask = taskName;

    this.isPomodoroOpen = true;
    this.resetTimer();
  }

  closePomodoro(): void {
    this.isPomodoroOpen = false;
    this.resetTimer();
  }

  startTimer(): void {
    if (!this.isRunning) {
      this.isRunning = true;
      this.startTime = Date.now();
      this.timer = setInterval(() => this.updateTimerDisplay(), 1000);
    }
  }

  resetTimer(): void {
    clearInterval(this.timer);
    this.isRunning = false;
    this.timerDisplay = '50:00';
  }

  private updateTimerDisplay(): void {
    const elapsedTime = Math.floor((Date.now() - this.startTime) / 1000);
    const timeLeft = this.totalDuration - elapsedTime;

    if (timeLeft <= 0) {
      clearInterval(this.timer);
      this.isRunning = false;
      this.showNotification = true;

      setTimeout(() => {
        this.showNotification = false;
      }, 3000);

      this.closePomodoro();
    } else {
      const minutes = Math.floor(timeLeft / 60);
      const seconds = timeLeft % 60;
      this.timerDisplay = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    }
  }

  private checkForNewDay(): void {
    const currentDate = new Date().toLocaleDateString();
  }
}
