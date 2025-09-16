import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Translation, TranslationService } from '../services/translation.service';

@Component({
  selector: 'app-edit-translation',
  templateUrl: './edit-translation.component.html',
  styleUrls: ['./edit-translation.component.css']
})
export class EditTranslationComponent implements OnInit {
  translation: Translation = {
    textEnglish: '',
    textFrench: '',
    textSpanish: '',
    context: ''
  };

  id!: number;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private translationService: TranslationService
  ) {}

  ngOnInit(): void {
    this.id = this.route.snapshot.params['id'];
    this.translationService.getAllTranslations().subscribe(translations => {
      const found = translations.find(t => t.id === this.id);
      if (found) {
        this.translation = { ...found };
      }
    });
  }

  onSubmit(): void {
    this.translationService.updateTranslation(this.id, this.translation).subscribe(() => {
      this.router.navigate(['/translations']);
    });
  }

  cancel(): void {
    this.router.navigate(['/translations']);
  }
}
