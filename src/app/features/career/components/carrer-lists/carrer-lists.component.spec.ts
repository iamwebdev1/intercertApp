import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CarrerListsComponent } from './carrer-lists.component';

describe('CarrerListsComponent', () => {
  let component: CarrerListsComponent;
  let fixture: ComponentFixture<CarrerListsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CarrerListsComponent]
    });
    fixture = TestBed.createComponent(CarrerListsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
