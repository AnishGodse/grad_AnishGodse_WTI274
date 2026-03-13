import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Findbyid } from './findbyid';

describe('Findbyid', () => {
  let component: Findbyid;
  let fixture: ComponentFixture<Findbyid>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Findbyid],
    }).compileComponents();

    fixture = TestBed.createComponent(Findbyid);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
