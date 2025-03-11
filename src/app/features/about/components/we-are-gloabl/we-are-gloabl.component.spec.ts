import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WeAreGloablComponent } from './we-are-gloabl.component';

describe('WeAreGloablComponent', () => {
  let component: WeAreGloablComponent;
  let fixture: ComponentFixture<WeAreGloablComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [WeAreGloablComponent]
    });
    fixture = TestBed.createComponent(WeAreGloablComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
