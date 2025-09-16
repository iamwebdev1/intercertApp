import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Iso14064LandingComponent } from './iso14064-landing.component';

describe('Iso14064LandingComponent', () => {
  let component: Iso14064LandingComponent;
  let fixture: ComponentFixture<Iso14064LandingComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [Iso14064LandingComponent]
    });
    fixture = TestBed.createComponent(Iso14064LandingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
