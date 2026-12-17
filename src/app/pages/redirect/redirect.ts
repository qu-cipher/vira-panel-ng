import { Component, inject, OnInit } from '@angular/core';
import { UserService } from '../../shared/user.service';
import { ToastService } from '../../shared/toast.service';
import { Router } from '@angular/router';
import { Logger } from '../../shared/logger.service';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  imports: [],
  selector: 'vira-redirect',
  styleUrl: './redirect.css',
  templateUrl: './redirect.html',
})
export class Redirect implements OnInit {
    private service = inject(UserService);
    private toast = inject(ToastService);
    private router = inject(Router);
    private log = inject(Logger).debug;

    ngOnInit(): void {
        this.log("REDIRECTOR", "Redirect initialized.");
        
        this.toast.show('درحال دریافت کاربر', { kind: 'info' });
        
        this.log("REDIRECTOR", "Getting access token from storage");
        
        const accessToken = this.service.getToken();
        if (!accessToken) {
            this.log("REDIRECTOR", "Null access token, ask user to login again.");

            this.toast.show("دوباره وارد شوید", { kind: 'warn' });
            this.router.navigate(['/auth/login']);
            return;
        }

        this.log("REDIRECTOR", "Asking for user type");

        this.service.getUserRole(accessToken).subscribe({
            next: (res) => {
                this.log("REDIRECTOR", `Got response: ${res}`);

                switch (res.toLowerCase()) {
                    case "consumer":
                        this.router.navigate(["/dash"]);
                        break;
                    case "moderator":
                        this.router.navigate(["/admin"]);
                        break;
                    case "overlord":
                        this.router.navigate(["/dash"]);
                        break;
                }
            },
            error: (err: HttpErrorResponse) => {
                this.log("REDIRECTOR", "Failed to get user type ", err);

                this.toast.show("خطای ناشناخته", { kind: "error" });
                this.service.deAuth();
                this.router.navigate(['/auth/login']);
            }
        });
    }
}
