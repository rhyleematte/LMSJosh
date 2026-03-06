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


class Activity(models.Model):
    title = models.CharField(max_length=255)
    description = models.TextField(blank=True, null=True)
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
