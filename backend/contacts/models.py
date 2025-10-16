#contacts/models.py
from django.db import models
from users.models import User

class Contact(models.Model):
    guardian = models.ForeignKey(User, on_delete=models.CASCADE, related_name='contacts')
    name = models.CharField(max_length=100)
    profile_picture = models.ImageField(upload_to='profile_pics/')
    prerecorded_video = models.FileField(upload_to='videos/')

    def __str__(self):
        return f"{self.name} ({self.guardian.username})"
