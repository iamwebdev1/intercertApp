import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BlogInnerComponent } from './features/blog/components/blog-inner/blog-inner.component';
import { CareerFormComponent } from './features/career/components/career-form/career-form.component';
import { PageNotFoundComponent } from './page-not-found/page-not-found.component'
import { ServicesComponent } from './features/services/services.component'
import { CustomerResourcesComponent } from './features/customer-resources/customer-resources.component';


const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./features/home/home.module').then(m => m.HomeModule)
  },
  {
    path: 'about',
    loadChildren: () => import('./features/about/about.module').then(m => m.AboutModule)
  },
   {
    path: 'lp/iso-cert',
    loadChildren: () => import('./features/landing/landing.module').then(m => m.LandingModule)
  },
  
  {
    path: 'resources/certification-process',
    loadChildren: () => import('./features/certification-process/certification-process.module').then(m => m.CertificationProcessModule)
  },
  {
    path: 'resources/suspended-clients',
    loadChildren: () => import('./features/suspended-clients/suspended-clients.module').then(m => m.SuspendedClientsModule)
  },
  {
    path: 'resources/certification-guideline',
    loadChildren: () => import('./features/certification-guideline/certification-guideline.module').then(m => m.CertificationGuidelineModule)
  },
  {
    path: 'resources/appeal-handling-and-grievances',
    loadChildren: () => import('./features/appeal-handling/appeal-handling.module').then(m => m.AppealHandlingModule)
  },
  {
    path: 'resources/complaint-handling-process',
    loadChildren: () => import('./features/complaint-hadling/complaint-hadling.module').then(m => m.ComplaintHadlingModule)
  },
  {
    path: 'resources/certification-verification',
    loadChildren: () => import('./features/cerification-verification/cerification-verification.module').then(m => m.CerificationVerificationModule)
  },
  {
    path: 'resources/training-verification',
    loadChildren: () => import('./features/training-verfication/training-verfication.module').then(m => m.TrainingVerficationModule)
  },
  {
    path: 'resources/customer-feedback',
    loadChildren: () => import('./features/customer-feedback/customer-feedback.module').then(m => m.CustomerFeedbackModule)
  },
    {
    path: 'lp/iso14064',
    loadChildren: () => import('./features/landings/iso14064/iso14064.module').then(m => m.Iso14064Module)
  },
  {
    path: 'services/governance-risk-compliance',
    loadChildren: () => import('./features/grc/grc.module').then(m => m.GrcModule)
  },
  {
    path: 'services/governance-risk-compliance/:id',
    loadChildren: () => import('./features/grc-subservice/grc-subservice.module').then(m => m.GrcSubserviceModule)
  },
  {
    path: 'services/audit-and-assessment',
    loadChildren: () => import('./features/audit-assessment/audit-assessment.module').then(m => m.AuditAssessmentModule)
  },
  {
    path: 'services/audit-and-assessment/:id',
    loadChildren: () => import('./features/audit-subservice/audit-subservice.module').then(m => m.AuditSubserviceModule)
  },
  {
    path: 'services/training/management-system-training',
    loadChildren: () => import('./features/management-system-training/management-system-training.module').then(m => m.ManagementSystemTrainingModule)
  },
  {
    path: 'services/training/management-system-training/:id',
    loadChildren: () => import('./features/training-subservice/training-subservice.module').then(m => m.TrainingSubserviceModule)
  },
  {
    path: 'services/training/professional-training/:id',
    loadChildren: () => import('./features/professional-sub-training/professional-sub-training.module').then(m => m.ProfessionalSubTrainingModule)
  },
  {
    path: 'services/training/professional-training',
    loadChildren: () => import('./features/professional-training/professional-training.module').then(m => m.ProfessionalTrainingModule)
  },
  {
    path: 'services/training',
    loadChildren: () => import('./features/training/training.module').then(m => m.TrainingModule)
  },
  {
    path: 'services/security-testing-compliance',
    loadChildren: () => import('./features/security-testing/security-testing.module').then(m => m.SecurityTestingModule)
  },
  {
    path: 'services/security-testing-compliance/:id',
    loadChildren: () => import('./features/security-subservice/security-subservice.module').then(m => m.SecuritySubserviceModule)
  },
  {
    path: 'blogs',
    loadChildren: () => import('./features/blog/blog.module').then(m => m.BlogModule)
  },
  {
    path: 'blogs',
    children: [
      {
        path: ':url',
        component: BlogInnerComponent
      }
    ]
  },
  {
    path: 'contactus',
    loadChildren: () => import('./features/contact/contact.module').then(m => m.ContactModule)
  },
  {
    path: 'privacy-policy',
    loadChildren: () => import('./features/privacy-policy/privacy-policy.module').then(m => m.PrivacyPolicyModule)
  },
  {
    path: 'careers',
    loadChildren: () => import('./features/career/career.module').then(m => m.CareerModule)
  },
  {
    path: 'careers/career-form/:id',
    component: CareerFormComponent
  },
  
{
  path: 'thank-you',
  loadComponent: () =>
    import('src/app/features/shared/thank-you/thank-you.component')
      .then(m => m.ThankYouComponent),
},
{
  path: 'unsubscribe/:token',
  loadComponent: () =>
    import('./features/home/components/newsletter/unsubscribe/unsubscribe.component').then(m => m.UnsubscribeComponent)
}
,
{
  path: 'newsletter/subscribe',
  loadComponent: () =>
    import('./features/home/components/newsletter/newsletter.component').then(m => m.NewsletterComponent)
},
{ path: 'services', component: ServicesComponent },
{ path: 'resources', component: CustomerResourcesComponent },
  {
    path: 'home',
    redirectTo: '/',
    pathMatch: 'full'
  },
  {
  path: '**',
  component: PageNotFoundComponent
}

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
