import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SidenavSubmenuComponent } from './sidenav-submenu.component';

describe('SidenavSubmenuComponent', () => {
  let component: SidenavSubmenuComponent;
  let fixture: ComponentFixture<SidenavSubmenuComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SidenavSubmenuComponent]
    });
    fixture = TestBed.createComponent(SidenavSubmenuComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
