package com.crud.EmployeeApplication;

import jakarta.persistence.*;

@Entity
@Table(name = "translations")
public class Translation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "text_english", nullable = false)
    private String textEnglish;

    @Column(name = "text_french", nullable = true)
    private String textFrench;

    @Column(name = "text_spanish", nullable = true)
     private String textSpanish;
   	@Column
    private String context; 

    // Getters / setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTextEnglish() { return textEnglish; }
    public void setTextEnglish(String textEnglish) { this.textEnglish = textEnglish; }

    public String getTextFrench() { return textFrench; }
    public void setTextFrench(String textFrench) { this.textFrench = textFrench; }

    public String getTextSpanish() { return textSpanish; }
    public void setTextSpanish(String textSpanish) { this.textSpanish = textSpanish; }
    
    public String getContext() {
		return context;
	}
	public void setContext(String context) {
		this.context = context;
	}
}
