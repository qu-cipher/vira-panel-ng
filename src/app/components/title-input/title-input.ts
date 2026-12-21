import { booleanAttribute, Component, computed, input, model } from '@angular/core';
import { FieldTree, FormField } from '@angular/forms/signals';

@Component({
  imports: [FormField],
  selector: 'vira-title-input',
  styleUrl: './title-input.css',
  templateUrl: './title-input.html',
})
export class TitleInput {
  type = input<'text' | 'number'>('text');
  title = input<string>('');
  required = input<boolean>(false, { transform: booleanAttribute });
  desc = input<string>('');
  placeholder = input<string>('');
  value = model<string>('');
  // optional signal-forms binding; when provided, the input is bound to the field tree
  to = input<FieldTree<string | null> | null>(null);

  onInput(event: Event) {
    this.value.set((event.target as HTMLInputElement).value);
  }
}
