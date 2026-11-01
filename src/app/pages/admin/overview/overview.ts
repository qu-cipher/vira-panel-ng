import { Component } from '@angular/core';
import { DashHeader } from '../../../layout/dash-header/dash-header';
import { Page } from '../../../components/page/page';
import { Card } from '../../../components/card/card';
import { CardGrid } from '../../../components/card-grid/card-grid';
import { Stat } from '../../../components/stat/stat';

@Component({
  imports: [DashHeader, Page, Card, CardGrid, Stat],
  selector: 'vira-overview',
  styleUrl: './overview.css',
  templateUrl: './overview.html',
})
export class Overview {}
