import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BenfitsMstComponent } from './benfits-mst.component';

describe('BenfitsMstComponent', () => {
  let component: BenfitsMstComponent;
  let fixture: ComponentFixture<BenfitsMstComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [BenfitsMstComponent]
    });
    fixture = TestBed.createComponent(BenfitsMstComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
