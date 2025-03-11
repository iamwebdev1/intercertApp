import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CompliancesLevelsComponent } from './compliances-levels.component';

describe('CompliancesLevelsComponent', () => {
  let component: CompliancesLevelsComponent;
  let fixture: ComponentFixture<CompliancesLevelsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CompliancesLevelsComponent]
    });
    fixture = TestBed.createComponent(CompliancesLevelsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
