package com.crud.EmployeeApplication;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/translations")
@CrossOrigin(origins = "http://localhost:4202")
public class TranslationController {

    @Autowired
    private TranslationRepository translationRepository;

    private RestTemplate restTemplate = new RestTemplate();

    // Get all translations
    @GetMapping
    public List<Translation> getAllTranslations() {
        return translationRepository.findAll();
    }

    // Get translation by ID
    @GetMapping("/{id}")
    public Translation getTranslationById(@PathVariable Long id) {
        return translationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Translation not found"));
    }

    // Search translations by English text
    @GetMapping("/search")
    public List<Translation> searchByEnglish(@RequestParam String q,
                                             @RequestParam(required = false) String context) {
        if (context != null && !context.isEmpty()) {
            return translationRepository.findByTextEnglishContainingIgnoreCaseAndContext(q, context);
        }
        return translationRepository.findByTextEnglishContainingIgnoreCase(q);
    }
    

    // Get translations by context
    @GetMapping("/context/{context}")
    public List<Translation> getByContext(@PathVariable String context) {
        return translationRepository.findByContext(context);
    }

    // Create translation
    @PostMapping
    public Translation translateAndSave(@RequestBody Translation translation) {
        // Translate English -> French & Spanish
        String french = translateText(translation.getTextEnglish(), "fr");
        String spanish = translateText(translation.getTextEnglish(), "es");

        translation.setTextFrench(french);
        translation.setTextSpanish(spanish);

        return translationRepository.save(translation);
    }

    // Update translation by ID
    @PutMapping("/{id}")
    public Translation updateTranslation(@PathVariable Long id, @RequestBody Translation translation) {
        Translation existing = translationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Translation not found"));

        existing.setTextEnglish(translation.getTextEnglish());
        existing.setTextFrench(translation.getTextFrench());
        existing.setTextSpanish(translation.getTextSpanish());
        existing.setContext(translation.getContext());

        return translationRepository.save(existing);
    }
    
 // Delete translation
    @DeleteMapping("/{id}")
    public void deleteTranslation(@PathVariable Long id) {
        Translation translation = translationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Translation not found with id: " + id));
        translationRepository.delete(translation);
    }


    // Helper method: call MyMemory API
    private String translateText(String text, String targetLang) {
        try {
            String url = "https://api.mymemory.translated.net/get?q=" + text + "&langpair=en|" + targetLang;
            Map<String, Object> response = restTemplate.getForObject(url, Map.class);
            Map<String, String> responseData = (Map<String, String>) response.get("responseData");
            return responseData.get("translatedText");
        } catch (Exception e) {
            e.printStackTrace();
            return null;
        }
    }
}
