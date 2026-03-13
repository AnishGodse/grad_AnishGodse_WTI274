import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OtherServices } from './other-services';

describe('OtherServices', () => {
  let component: OtherServices;
  let fixture: ComponentFixture<OtherServices>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [OtherServices],
    }).compileComponents();

    fixture = TestBed.createComponent(OtherServices);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
