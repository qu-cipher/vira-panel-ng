import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TelemtryChart } from './telemtry-chart';

describe('TelemtryChart', () => {
  let component: TelemtryChart;
  let fixture: ComponentFixture<TelemtryChart>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TelemtryChart],
    }).compileComponents();

    fixture = TestBed.createComponent(TelemtryChart);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
