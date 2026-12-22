import { Component, computed, inject, linkedSignal, OnInit, signal } from '@angular/core';
import { form, required, email, pattern, applyWhenValue, FieldTree } from '@angular/forms/signals';
import { UserProfile, UserConsumerType, LegalModel } from '../../../shared/types/user.model';
import { DashHeader } from '../../../layout/dash-header/dash-header';
import { TitleInput } from '../../../components/title-input/title-input';
import { Button } from '../../../components/button/button';
import { Dropdown, DropdownOption } from '../../../components/dropdown/dropdown';
import { FileDrop } from '../../../components/file-drop/file-drop';

import { Page } from '../../../components/page/page';
import { Tabs } from '../../../components/tabs/tabs';
import { Tab } from '../../../components/tab/tab';
import { FormGrid } from '../../../components/form-grid/form-grid';
import { Field } from '../../../components/field/field';
import { UserService } from '../../../shared/user.service';
import { Router } from '@angular/router';
import { Logger } from '../../../shared/logger.service';
import { ToastService } from '../../../shared/toast.service';

type views = 'personal' | 'legal'

const PROVINCES: Record<string, readonly string[]> = {
  'آذربایجان شرقی': ['تبریز', 'مراغه', 'مرند', 'میانه', 'اهر', 'بناب'],
  'آذربایجان غربی': ['ارومیه', 'خوی', 'مهاباد', 'میاندوآب', 'بوکان', 'سلماس'],
  'اردبیل': ['اردبیل', 'پارس‌آباد', 'مشگین‌شهر', 'خلخال', 'گرمی'],
  'اصفهان': ['اصفهان', 'کاشان', 'خمینی‌شهر', 'نجف‌آباد', 'شاهین‌شهر', 'شهرضا'],
  'البرز': ['کرج', 'فردیس', 'نظرآباد', 'هشتگرد', 'اشتهارد'],
  'ایلام': ['ایلام', 'دهلران', 'ایوان', 'آبدانان', 'دره‌شهر'],
  'بوشهر': ['بوشهر', 'برازجان', 'گناوه', 'کنگان', 'دیلم'],
  'تهران': ['تهران', 'اسلامشهر', 'شهریار', 'ورامین', 'قدس', 'پاکدشت', 'دماوند'],
  'چهارمحال و بختیاری': ['شهرکرد', 'بروجن', 'فارسان', 'لردگان'],
  'خراسان جنوبی': ['بیرجند', 'قائن', 'طبس', 'فردوس', 'نهبندان'],
  'خراسان رضوی': ['مشهد', 'نیشابور', 'سبزوار', 'تربت حیدریه', 'قوچان', 'کاشمر'],
  'خراسان شمالی': ['بجنورد', 'شیروان', 'اسفراین', 'جاجرم'],
  'خوزستان': ['اهواز', 'آبادان', 'دزفول', 'خرمشهر', 'اندیمشک', 'بهبهان', 'ماهشهر'],
  'زنجان': ['زنجان', 'ابهر', 'خرمدره', 'قیدار'],
  'سمنان': ['سمنان', 'شاهرود', 'دامغان', 'گرمسار'],
  'سیستان و بلوچستان': ['زاهدان', 'زابل', 'چابهار', 'ایرانشهر', 'خاش', 'سراوان'],
  'فارس': ['شیراز', 'مرودشت', 'کازرون', 'جهرم', 'فسا', 'لار', 'آباده'],
  'قزوین': ['قزوین', 'تاکستان', 'الوند', 'بوئین‌زهرا', 'آبیک'],
  'قم': ['قم', 'قنوات', 'جعفریه', 'کهک', 'دستجرد', 'سلفچگان'],
  'کردستان': ['سنندج', 'سقز', 'مریوان', 'بانه', 'قروه', 'بیجار'],
  'کرمان': ['کرمان', 'رفسنجان', 'سیرجان', 'بم', 'جیرفت', 'زرند'],
  'کرمانشاه': ['کرمانشاه', 'اسلام‌آباد غرب', 'کنگاور', 'هرسین', 'سنقر', 'پاوه'],
  'کهگیلویه و بویراحمد': ['یاسوج', 'دهدشت', 'دوگنبدان', 'سی‌سخت', 'لیکک'],
  'گلستان': ['گرگان', 'گنبد کاووس', 'علی‌آباد کتول', 'آق‌قلا', 'بندر ترکمن', 'کردکوی'],
  'گیلان': ['رشت', 'بندر انزلی', 'لاهیجان', 'لنگرود', 'تالش', 'آستارا', 'رودسر'],
  'لرستان': ['خرم‌آباد', 'بروجرد', 'دورود', 'الیگودرز', 'کوهدشت', 'ازنا'],
  'مازندران': ['ساری', 'بابل', 'آمل', 'قائم‌شهر', 'بهشهر', 'چالوس', 'تنکابن', 'نوشهر'],
  'مرکزی': ['اراک', 'ساوه', 'خمین', 'محلات', 'دلیجان', 'شازند'],
  'هرمزگان': ['بندرعباس', 'قشم', 'کیش', 'میناب', 'بندر لنگه', 'حاجی‌آباد'],
  'همدان': ['همدان', 'ملایر', 'نهاوند', 'اسدآباد', 'تویسرکان', 'کبودرآهنگ'],
  'یزد': ['یزد', 'میبد', 'اردکان', 'بافق', 'مهریز', 'ابرکوه'],
};

const toOption = (name: string): DropdownOption => ({ value: name, label: name });

@Component({
  imports: [DashHeader, TitleInput, Button, Dropdown, FileDrop, Page, Tabs, Tab, FormGrid, Field],
  selector: 'vira-profile',
  styleUrl: './profile.css',
  templateUrl: './profile.html',
})
export class Profile implements OnInit {
    private toaster = inject(ToastService);
    private router = inject(Router);
    private service = inject(UserService);
    private log = inject(Logger).debug;
    
    view = signal<views>('personal');
    private isAccountLegal = false;

    // NOTE: text fields are initialized with '' instead of null. Native text inputs
    // bound via [formField] cannot represent null; doing so produces a `parse`
    // error (with no message -> empty error item) and breaks the two-way binding,
    // so typing never updates the model.
    personal = signal<UserProfile>({
        fullname: '',
        nationalCode: '',
        phoneNumber: '',
        email: '',
        consumerType: null,
    });

    legal = signal<LegalModel>({
        companyName: '',
        nationalId: '',
        economicCode: '',
        registrationNumber: '',
        phone: '',
        postalCode: '',
        state: null,
        city: null,
        address: '',
        establishmentDoc: null,
    });

    personalForm = form(this.personal, (p) => {
        required(p.fullname, { message: 'نام و نام خانوادگی نمی‌تواند خالی باشد.' });
        required(p.nationalCode, { message: 'کد ملی نمی‌تواند خالی باشد.' });
        required(p.phoneNumber, { message: 'شماره همراه نمی‌تواند خالی باشد.' });
        required(p.email, { message: 'ایمیل نمی‌تواند خالی باشد.' })

        applyWhenValue(p.nationalCode, (v): v is string => v !== null, (s) =>
            pattern(s, /^\d{10}$/, { message: 'کد ملی باید ۱۰ رقم باشد.' }),
        );
        applyWhenValue(p.phoneNumber, (v): v is string => v !== null, (s) =>
            pattern(s, /^(\+98|0)?9\d{9}$/, { message: 'شماره همراه معتبر نیست.' }),
        );
        applyWhenValue(p.email, (v): v is string => !!v, (s) =>
            email(s, { message: 'ایمیل معتبر نیست.' }),
        );
    });

    legalForm = form(this.legal, (l) => {
        required(l.companyName, { message: 'نام شرکت/سازمان نمی‌تواند خالی باشد.' });
        required(l.nationalId, { message: 'شناسه ملی نمی‌تواند خالی باشد.' });
        required(l.economicCode, { message: 'کد اقتصادی نمی‌تواند خالی باشد.' });
        required(l.registrationNumber, { message: 'شماره ثبت نمی‌تواند خالی باشد.' });
        required(l.phone, { message: 'تلفن ثابت نمی‌تواند خالی باشد.' });
        pattern(l.phone, /^0\d{9,10}$/, { message: 'تلفن ثابت معتبر نیست.' });
        required(l.postalCode, { message: 'کدپستی نمی‌تواند خالی باشد.' });
        pattern(l.postalCode, /^\d{10}$/, { message: 'کدپستی باید ۱۰ رقم باشد.' });
        required(l.state, { message: 'استان را انتخاب کنید.' });
        required(l.city, { message: 'شهر را انتخاب کنید.' });
        required(l.address, { message: 'نشانی کامل نمی‌تواند خالی باشد.' });
    });

    stateOptions = Object.keys(PROVINCES).map(toOption);
    selectedState = signal<string | null>(null);
    cityOptions = computed(() => (PROVINCES[this.selectedState() ?? ''] ?? []).map(toOption));
    // resets to null whenever the selected state changes
    selectedCity = linkedSignal<string | null, string | null>({
        source: this.selectedState,
        computation: () => null,
    });

    fileInput = signal<File[]>([]);

    accountType = [
        { value: 'COMMON', label: 'شخص حقیقی' },
        { value: 'LEGAL', label: 'شخص حقوقی' }
    ];

    switchToPersonal() {
        this.view.set('personal');
    }
    switchToLegal() {
        if (this.isAccountLegal) {
            this.view.set('legal');
        } else {
            this.toaster.show("باید نوع حساب حقوقی باشد", { kind: 'error' })
        }
    }

    private readonly personalFieldKeys = ['fullname', 'nationalCode', 'phoneNumber', 'email', 'post', 'consumerType'] as const;
    private readonly legalFieldKeys = ['companyName', 'nationalId', 'economicCode', 'registrationNumber', 'phone', 'postalCode', 'state', 'city', 'address'] as const;

    private logInvalidFields(name: string, tree: FieldTree<unknown>, keys: readonly string[]) {
        for (const key of keys) {
            const field = (tree as Record<string, FieldTree<unknown>>)[key];
            const errors = field().errors();
            if (errors.length === 0) continue;

            this.log(
                "PROFILE",
                `Field "${key}" in ${name} form is invalid`,
                { value: field().value(), errors: errors.map((e) => ({ kind: e.kind, message: e.message })) },
            );
        }
    }

    savePersonal() {
        this.log("PROFILE", "Attempting to save personal data");

        this.personalForm().markAsTouched();
        const personalInvalid = this.personalForm().invalid();

        if (personalInvalid) {
            this.log("PROFILE", "Personal fields are invalid.");
            this.logInvalidFields("personal", this.personalForm, this.personalFieldKeys);
            return;
        }

        this.service.updateUserProfile(this.personal()).subscribe({
            next: (res) => {
                this.log("PROFILE", "Personal data saved");
                this.log("PROFILE", "Got response ", res);

                this.toaster.show("اطلاعات ذخیره شدند", { kind: 'success' });

                this.ngOnInit();
            },
            error: (err) => {
                this.toaster.show("اطلاعات ذخیره نشدند", { kind: 'error' });
                this.log("PROFILE", "Failed to save personal data ", err);
            }
        });
    }

    saveLegal() {
        this.log("PROFILE", "Attempting to save legal data");

        this.legalForm().markAsTouched();
        const legalInvalid = this.legalForm().invalid();

        this.log("PROFILE", "", this.legal());

        if (legalInvalid) {
            this.log("PROFILE", "Legal fields are invalid.");
            this.logInvalidFields("legal", this.legalForm, this.legalFieldKeys);
            return;
        }

        // this.service.updateUserLegalProfile(this.legal()).subscribe({
        //     next: (res) => {
        //         this.log("PROFILE", "Legal data saved");
        //         this.log("PROFILE", "Got response ", res);

        //         this.toaster.show("اطلاعات ذخیره شدند", { kind: 'success' });
        //     },
        //     error: (err) => {
        //         this.toaster.show("اطلاعات ذخیره نشدند", { kind: 'error' });
        //         this.log("PROFILE", "Failed to save legal data ", err);
        //     }
        // });
    }

    ngOnInit(): void {
        this.log("PROFILE", "Profile initialized");
        
        this.log("PROFILE", "Getting access token");

        const accessToken = this.service.getToken();
        if (!accessToken) {
            this.log("PROFILE", "Token was not found");

            this.toaster.show("دوباره وارد شوید", { kind: 'warn' });
            this.router.navigate(['/auth/login']);
            return;
        }

        this.service.getUserProfile(accessToken).subscribe({
            next: (profile: UserProfile) => {
                this.log("PROFILE", "User profile fetched, populating personal form ", profile);

                this.personal.update(() => ({
                    fullname: profile.fullname ?? '',
                    nationalCode: profile.nationalCode ?? '',
                    phoneNumber: profile.phoneNumber ?? '',
                    email: profile.email ?? '',
                    consumerType: profile.consumerType === "LEGAL"
                        ? UserConsumerType.LEGAL
                        : UserConsumerType.COMMON,
                }));

                this.isAccountLegal = profile.consumerType === "LEGAL";
            },
            error: (err) => {
                this.log("PROFILE", "Failed to fetch user profile ", err);
            },
        });
    }
}
