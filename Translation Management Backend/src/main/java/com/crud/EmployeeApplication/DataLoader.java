//package com.crud.EmployeeApplication;
//
//
//
//import org.springframework.boot.CommandLineRunner;
//import org.springframework.stereotype.Component;
//import org.springframework.beans.factory.annotation.Autowired;
//
//import java.util.Random;
//import java.util.stream.IntStream;
//
//@Component
//public class DataLoader implements CommandLineRunner {
//
//    @Autowired
//    private TranslationRepository translationRepository;
//
//    private final String[] sampleEnglishWords = {
//        "hello", "world", "user", "test", "apple", "orange", "banana", "cat", "dog", "spring"
//    };
//
//    private final String[] sampleFrenchWords = {
//        "bonjour", "monde", "utilisateur", "test", "pomme", "orange", "banane", "chat", "chien", "printemps"
//    };
//
//    private final String[] sampleSpanishWords = {
//        "hola", "mundo", "usuario", "prueba", "manzana", "naranja", "plátano", "gato", "perro", "primavera"
//    };
//
//    @Override
//    public void run(String... args) throws Exception {
//        int batchSize = 1000;  // Save in batches to avoid memory issues
//        int totalRecords = 100_000;  // Total records to generate
//
//        Random random = new Random();
//
//        IntStream.rangeClosed(1, totalRecords).forEach(i -> {
//            Translation t = new Translation();
//            t.setTextEnglish(sampleEnglishWords[random.nextInt(sampleEnglishWords.length)] + " " + i);
//            t.setTextFrench(sampleFrenchWords[random.nextInt(sampleFrenchWords.length)] + " " + i);
//            t.setTextSpanish(sampleSpanishWords[random.nextInt(sampleSpanishWords.length)] + " " + i);
//            translationRepository.save(t);
//
//            if (i % batchSize == 0) {
//                System.out.println("Inserted " + i + " records...");
//            }
//        });
//
//        System.out.println("✅ Database populated with " + totalRecords + " translation records!");
//    }
//}
