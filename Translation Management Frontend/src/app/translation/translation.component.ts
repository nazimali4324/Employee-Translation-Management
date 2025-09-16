import { Component, OnInit } from '@angular/core';
import { Translation, TranslationService } from '../services/translation.service';

@Component({
  selector: 'app-translation',
  templateUrl: './translation.component.html',
  styleUrls: ['./translation.component.css']
})
export class TranslationComponent implements OnInit {
  translations: Translation[] = [];
  filteredList: Translation[] = [];      // list after filtering (search)
  translation: Translation = { textEnglish: '', textFrench: '', textSpanish: '', context: '' };
  selectedTranslation: Translation | null = null; // for View details
  searchText: string = '';               // search input bound here

  loading = false;
  error: string | null = null;

  constructor(private translationService: TranslationService) {}

  ngOnInit(): void {
    this.loadTranslations();
  }

  loadTranslations(): void {
    this.translationService.getAllTranslations().subscribe({
      next: (data) => {
        this.translations = data || [];
        this.applyFilter(); // ensure filteredList is initialised
      },
      error: (err) => {
        console.error('Failed to load translations', err);
      }
    });
  }

  // Called by form Save button
  saveTranslation(): void {
    if (!this.translation.textEnglish?.trim()) {
      this.error = 'English text is required';
      return;
    }
    this.loading = true;
    this.error = null;

    if (this.translation.id) {
      // update
      this.translationService.updateTranslation(this.translation.id, this.translation).subscribe({
        next: () => {
          this.loadTranslations();
          this.resetForm();
          this.loading = false;
        },
        error: (err) => {
          console.error('Update failed', err);
          this.error = 'Update failed';
          this.loading = false;
        }
      });
    } else {
      // create
      this.translationService.saveTranslation(this.translation).subscribe({
        next: () => {
          this.loadTranslations();
          this.resetForm();
          this.loading = false;
        },
        error: (err) => {
          console.error('Save failed', err);
          this.error = 'Save failed';
          this.loading = false;
        }
      });
    }
  }

  // Edit: load the item into the form
  editTranslation(itemOrId: Translation | number | undefined): void {
    let t: Translation | undefined;
    if (!itemOrId) return;
    if (typeof itemOrId === 'number') {
      t = this.translations.find(tt => tt.id === itemOrId);
    } else {
      t = itemOrId;
    }
    if (t) this.translation = { ...t }; // shallow clone into form
    this.selectedTranslation = null; // hide details if open
    window.scrollTo({ top: 0, behavior: 'smooth' }); // scroll form into view
  }

  // Delete
  deleteTranslation(id: number | undefined): void {
    if (!id) return;
    if (!confirm('Delete this translation?')) return;
    this.translationService.deleteTranslation(id).subscribe({
      next: () => {
        // refresh list and filter
        this.loadTranslations();
        if (this.selectedTranslation?.id === id) this.selectedTranslation = null;
      },
      error: (err) => console.error('Delete failed', err)
    });
  }

  // View details (shows details card below)
  viewTranslationDetails(itemOrId: Translation | number | undefined): void {
    let t: Translation | undefined;
    if (!itemOrId) return;
    if (typeof itemOrId === 'number') {
      t = this.translations.find(tt => tt.id === itemOrId);
    } else {
      t = itemOrId;
    }
    if (t) {
      this.selectedTranslation = t;
      // scroll to details card
      setTimeout(() => {
        const el = document.getElementById('translation-details');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 50);
    }
  }

  // Filter locally (no pipes). Call this on every change of searchText.
  applyFilter(): void {
    const q = (this.searchText || '').trim().toLowerCase();
    if (!q) {
      this.filteredList = [...this.translations];
      return;
    }
    this.filteredList = this.translations.filter(t =>
      (t.textEnglish || '').toLowerCase().includes(q) ||
      (t.textFrench || '').toLowerCase().includes(q) ||
      (t.textSpanish || '').toLowerCase().includes(q) ||
      (t.context || '').toLowerCase().includes(q)
    );
  }

  // Reset form and selected view
  resetForm(): void {
    this.translation = { textEnglish: '', textFrench: '', textSpanish: '', context: '' };
    this.selectedTranslation = null;
    this.error = null;
    // keep searchText as-is
  }
}
