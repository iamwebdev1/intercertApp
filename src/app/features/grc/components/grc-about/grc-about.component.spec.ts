import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GrcAboutComponent } from './grc-about.component';

describe('GrcAboutComponent', () => {
  let component: GrcAboutComponent;
  let fixture: ComponentFixture<GrcAboutComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GrcAboutComponent]
    });
    fixture = TestBed.createComponent(GrcAboutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
