import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FirewallSecurityComponent } from './firewall-security.component';

describe('FirewallSecurityComponent', () => {
  let component: FirewallSecurityComponent;
  let fixture: ComponentFixture<FirewallSecurityComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FirewallSecurityComponent]
    });
    fixture = TestBed.createComponent(FirewallSecurityComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
