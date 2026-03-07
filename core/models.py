from django.contrib.auth.models import AbstractUser
from django.db import models

class User(AbstractUser):
    ROLE_CHOICES = (
        ('TEACHER', 'Teacher'),
        ('STUDENT', 'Student'),
    )
    role = models.CharField(max_length=10, choices=ROLE_CHOICES, default='STUDENT')
    face_descriptor = models.JSONField(null=True, blank=True)
    
    # Required for Student login
    student_id = models.CharField(max_length=50, null=True, blank=True, unique=True)
    
    def __str__(self):
        return f"{self.username} ({self.role})"


import random
import string

class Classroom(models.Model):
    name = models.CharField(max_length=255)
    teacher = models.ForeignKey(User, on_delete=models.CASCADE, related_name='teaching_classes')
    students = models.ManyToManyField(User, related_name='enrolled_classes', blank=True)
    join_code = models.CharField(max_length=6, unique=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def save(self, *args, **kwargs):
        if not self.join_code:
            # Generate a 6-character random alphanumeric code
            while True:
                code = ''.join(random.choices(string.ascii_uppercase + string.digits, k=6))
                if not Classroom.objects.filter(join_code=code).exists():
                    self.join_code = code
                    break
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.name} ({self.join_code})"

class Activity(models.Model):
    title = models.CharField(max_length=255)
    description = models.TextField(blank=True, null=True)
    classroom = models.ForeignKey(Classroom, on_delete=models.CASCADE, related_name='activities', null=True)
    created_by = models.ForeignKey(User, on_delete=models.CASCADE, related_name='created_activities')
    
    # Storing the entire quiz structure (questions, choices, answers) as JSON
    content = models.JSONField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title


class Submission(models.Model):
    student = models.ForeignKey(User, on_delete=models.CASCADE, related_name='submissions')
    activity = models.ForeignKey(Activity, on_delete=models.CASCADE, related_name='submissions')
    score = models.IntegerField()
    submitted_at = models.DateTimeField(auto_now_add=True)
    
    # Optional detailed answers
    answers = models.JSONField(null=True, blank=True)

    def __str__(self):
        return f"{self.student.username} - {self.activity.title} ({self.score})"
