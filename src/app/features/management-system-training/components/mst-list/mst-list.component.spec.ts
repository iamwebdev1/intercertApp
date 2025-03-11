import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MstListComponent } from './mst-list.component';

describe('MstListComponent', () => {
  let component: MstListComponent;
  let fixture: ComponentFixture<MstListComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MstListComponent]
    });
    fixture = TestBed.createComponent(MstListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
