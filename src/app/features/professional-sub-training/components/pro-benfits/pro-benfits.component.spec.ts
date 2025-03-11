import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProBenfitsComponent } from './pro-benfits.component';

describe('ProBenfitsComponent', () => {
  let component: ProBenfitsComponent;
  let fixture: ComponentFixture<ProBenfitsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ProBenfitsComponent]
    });
    fixture = TestBed.createComponent(ProBenfitsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
