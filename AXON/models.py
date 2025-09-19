from django.db import models

class Student(models.Model):
    COURSE_CHOICES = [
        ("CSE", "Computer Science Engineering"),
        ("EEE", "Electrical & Electronics Engineering"),
        ("MECH", "Mechanical Engineering"),
        ("IT", "Information Technology"),
        ("BBA", "Bachelor of Business Administration"),
        ("MBA", "Master of Business Administration"),
    ]

    name = models.CharField(max_length=100)
    email = models.EmailField(unique=True)
    course = models.CharField(max_length=20, choices=COURSE_CHOICES)
    date_of_birth = models.DateField()

    def __str__(self):
        return f"{self.name} - {self.course}"
    

