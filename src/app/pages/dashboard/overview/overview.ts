import { Component, inject, OnInit, signal } from '@angular/core';
import { DashHeader } from '../../../layout/dash-header/dash-header';
import { Button } from '../../../components/button/button';
import { Notification } from '../../../components/notification/notification';
import { Card } from '../../../components/card/card';
import { Pie } from '../../../widgets/pie/pie';
import { HBar } from '../../../widgets/hbar/hbar';
import { ToastService } from '../../../shared/toast.service';

import { Page } from '../../../components/page/page';
import { CardGrid } from '../../../components/card-grid/card-grid';
import { Stat } from '../../../components/stat/stat';
import { TelemtryChart } from '../../../components/telemtry-chart/telemtry-chart';
import { Router } from '@angular/router';
import { UserService } from '../../../shared/user.service';
import { Plan, PlanPeriod, UserPlan } from '../../../shared/types/user.model';
import { Logger } from '../../../shared/logger.service';

@Component({
  imports: [DashHeader, Notification, Button, Card, Pie, HBar, Page, CardGrid, Stat, TelemtryChart],
  selector: 'vira-overview',
  styleUrl: './overview.css',
  templateUrl: './overview.html',
})
export class Overview implements OnInit {
    private toaster = inject(ToastService);
    private router = inject(Router);
    private service = inject(UserService);
    private log = inject(Logger).debug;

    readonly plan = signal<UserPlan | null>(null);

    ngOnInit(): void {
        this.log("User Dashboard", "overview initialized");

        const accessToken = this.service.getToken();
        if (!accessToken) {
            this.log("User Dashboard", "Token was not found");

            this.toaster.show("دوباره وارد شوید", { kind: 'warn' });
            this.router.navigate(['/auth/login']);
            return;
        }

        this.log("User Dashboard", "Requesting for user's plan data");

        this.service.getUserPlan(accessToken).subscribe({
            next: (res) => {
                this.log("User Dashboard", "Got plan data: ", res);

                this.plan.set(res);
            },
            error: (err) => {
                this.log("User Dashboard", "Failed to get plan data ", err);
            }
        });
    }

    persianPeriod(period?: PlanPeriod): string {
        switch(period) {
            case "MONTHLY": return "ماهانه";
            case "TWO_MONTHS": return "دوماهه";
            case "THREE_MONTHS": return "سه‌ماهه";
            case "SIX_MONTHS": return "شش‌ماهه";
            case "YEARLY": return "سالانه";
            default: return "نامشخص"
        }
    }

    toPersianDate(timestamp: string) {
        const date = new Date(timestamp);
        return date.toLocaleDateString('fa-IR-u-ca-persian');
    }

    test() {
        this.toaster.show("به زودی", { kind: 'success' })
    }
}
