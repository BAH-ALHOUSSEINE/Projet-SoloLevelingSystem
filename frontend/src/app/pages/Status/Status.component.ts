import { Component, OnInit, Inject, PLATFORM_ID, AfterViewInit } from '@angular/core'
import { CommonModule, isPlatformBrowser } from '@angular/common'
import { Router } from '@angular/router'
import { UserService } from '../../services/user.service'

/**
 * StatusComponent is responsible for displaying and managing the user's status page.
 * It fetches user information and stats from the server and updates the UI accordingly.
 */
@Component({
  standalone: true,
  selector: 'app-status-page',
  imports: [CommonModule],
  templateUrl: './Status.component.html',
  styleUrls: ['./Status.component.css'],
})
export class StatusComponent implements OnInit, AfterViewInit {
  // User Info
  username: string = ''
  race: string = ''
  title: string = ''
  nationality: string = ''
  location: string = ''
  rank: string = ''
  level: number = 1

  // User Stats
  hp: number = 0
  maxHp: number = 100
  mp: number = 0
  maxMp: number = 100
  stm: number = 0
  maxStm: number = 100
  fatigue: number = 0
  exp: number = 0
  maxExp: number = 100

  str: number = 0
  agi: number = 0
  vit: number = 0
  int: number = 0
  per: number = 0
  wis: number = 0

  // We no longer need 'token' in localStorage
  userId: string = ''

  /**
   * Constructor for StatusComponent.
   * @param router - Router for navigation.
   * @param userService - Service to fetch user data and stats.
   * @param platformId - Platform identifier to check if the code is running in the browser.
   */
  constructor(
    private router: Router,
    private userService: UserService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  /**
   * Lifecycle hook that is called after data-bound properties of a directive are initialized.
   * Fetches user data and stats if running in the browser.
   */
  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.userId = localStorage.getItem('userId') || ''
      if (!this.userId) {
        console.error('User ID is missing.')
      } else {
        // You can now directly fetch user info and stats
        // The cookie is automatically sent with each request
        this.fetchUserData()
        this.fetchUserStats()
      }
    }
  }

  /**
   * Lifecycle hook that is called after a component's view has been fully initialized.
   * Updates the UI elements related to fatigue and progress bars if running in the browser.
   */
  ngAfterViewInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.updateFatigueProgress()
      this.updateProgressBars()
    }
  }

  /**
   * Fetches user data from the server and updates the component's properties.
   */
  fetchUserData(): void {
    this.userService.getUserById(this.userId).subscribe({
      next: (userResponse) => {
        this.username = userResponse.username
        this.race = userResponse.race
        this.title = userResponse.title
        this.nationality = userResponse.nationality
        this.location = userResponse.location
        this.rank = userResponse.rank
        this.level = userResponse.level
        console.log('User Data:', userResponse._id)
      },
      error: (err) => console.error('Error fetching user data:', err),
    })
  }

  /**
   * Fetches user stats from the server and updates the component's properties.
   */
  fetchUserStats(): void {
    this.userService.getUserStats(this.userId).subscribe({
      next: (statsResponse) => {
        this.hp = statsResponse.hp
        this.mp = statsResponse.mp
        this.stm = statsResponse.stm
        this.fatigue = statsResponse.fatigue
        this.exp = statsResponse.exp

        this.str = statsResponse.str
        this.agi = statsResponse.agi
        this.vit = statsResponse.vit
        this.int = statsResponse.int
        this.per = statsResponse.per
        this.wis = statsResponse.wis

        this.updateUI()
        console.log('User Stats:', statsResponse)
      },
      error: (err) => console.error('Error fetching user stats:', err),
    })
  }

  /**
   * Updates the UI elements related to fatigue and progress bars.
   */
  updateUI(): void {
    this.updateFatigueProgress()
    this.updateProgressBars()
  }

  /**
   * Updates the fatigue progress circle based on the user's fatigue level.
   */
  updateFatigueProgress(): void {
    const circle = document.querySelector('.progress-ring__circle') as SVGCircleElement
    if (circle) {
      const radius = circle.r.baseVal.value
      const circumference = 2 * Math.PI * radius
      const offset = circumference - (this.fatigue / 100) * circumference
      circle.style.strokeDasharray = `${circumference} ${circumference}`
      circle.style.strokeDashoffset = `${offset}`
    }
  }

  /**
   * Updates all progress bars (HP, MP, Stamina, EXP) based on their current values.
   */
  updateProgressBars(): void {
    this.updateProgressBar('hp', this.hp, this.maxHp)
    this.updateProgressBar('mp', this.mp, this.maxMp)
    this.updateProgressBar('stm', this.stm, this.maxStm)
    this.updateProgressBar('exp', this.exp, this.maxExp)
  }

  /**
   * Updates a specific progress bar based on the current and maximum values.
   * @param stat - The stat name (e.g., 'hp', 'mp', 'stm', 'exp').
   * @param currentValue - The current value of the stat.
   * @param maxValue - The maximum value of the stat.
   */
  updateProgressBar(stat: string, currentValue: number, maxValue: number): void {
    const fillElement = document.getElementById(`${stat}-fill`)
    if (fillElement) {
      const percentage = (currentValue / maxValue) * 100
      fillElement.style.width = `${percentage}%`
    }
  }

  /**
   * Navigates to the daily quests page.
   */
  goToDailyQuests(): void {
    this.router.navigate(['/daily-quests'])
  }
  goToStudySession(): void {
    this.router.navigate(['/study-session'])
  }
}
