import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProPrerequistiesComponent } from './pro-prerequisties.component';

describe('ProPrerequistiesComponent', () => {
  let component: ProPrerequistiesComponent;
  let fixture: ComponentFixture<ProPrerequistiesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ProPrerequistiesComponent]
    });
    fixture = TestBed.createComponent(ProPrerequistiesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
