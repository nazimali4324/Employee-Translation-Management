import { Pipe, PipeTransform } from '@angular/core';
import { Translation } from '../services/translation.service';

@Pipe({
  name: 'filterContext'
})
export class FilterContextPipe implements PipeTransform {

  transform(translations: Translation[], searchText: string): Translation[] {
    if (!translations || !searchText) {
      return translations;
    }

    searchText = searchText.toLowerCase();

    return translations.filter(t => 
      t.context?.toLowerCase().includes(searchText)
    );
  }

}
