import { Routes } from '@angular/router';
import { SignInComponent } from './pages/SignIn/SignIn.component';
import { SignUpComponent } from './pages/SignUp/SignUp.component';
import { HomeComponent } from './pages/Home/Home.component';
import { StatusComponent } from './pages/Status/Status.component';
import { DailyQuestsComponent } from './pages/DailyQuests/DailyQuests.component';
import { PhysicalQuestsComponent } from './pages/PhysicalQuests/PhysicalQuests.component';
import { MentalQuestsComponent } from './pages/MentalQuests/MentalQuests.component';
import { SpiritualQuestsComponent } from './pages/SpiritualQuests/SpiritualQuests.component';
import { QuestRewardsComponent } from './pages/QuestRewards/QuestRewards.component';
import { StudySessionComponent } from './pages/StudySessions/studySession.component';
export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'sign-in', component: SignInComponent },
  { path: 'sign-up', component: SignUpComponent },
  { path: 'status', component: StatusComponent },
  { path: 'daily-quests', component: DailyQuestsComponent},
  { path: 'physical-quests', component: PhysicalQuestsComponent},
  { path: 'mental-quests', component: MentalQuestsComponent},
  { path: 'spiritual-quests', component: SpiritualQuestsComponent},	
  { path: 'quest-rewards/:questType', component: QuestRewardsComponent}, 
  { path: 'study-session', component: StudySessionComponent }, 
  { path: '**', redirectTo: '' }
];
