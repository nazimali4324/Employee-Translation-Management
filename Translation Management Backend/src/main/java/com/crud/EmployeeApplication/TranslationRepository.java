package com.crud.EmployeeApplication;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TranslationRepository extends JpaRepository<Translation, Long> {

    // Search by English text
    List<Translation> findByTextEnglishContainingIgnoreCase(String textEnglish);

    // Search by context
    List<Translation> findByContext(String context);

    // Search by English text AND context
    List<Translation> findByTextEnglishContainingIgnoreCaseAndContext(String textEnglish, String context);
}


