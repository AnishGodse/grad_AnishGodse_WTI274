import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Displayall } from './displayall';

describe('Displayall', () => {
  let component: Displayall;
  let fixture: ComponentFixture<Displayall>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Displayall],
    }).compileComponents();

    fixture = TestBed.createComponent(Displayall);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
