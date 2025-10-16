#call_history/models.py
from django.db import models
from users.models import User
from contacts.models import Contact

class CallHistory(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='call_histories')
    contact = models.ForeignKey(Contact, on_delete=models.CASCADE, related_name='call_histories')
    timestamp = models.DateTimeField(auto_now_add=True)
    duration_seconds = models.PositiveIntegerField(default=0)

    def __str__(self):
        return f"{self.user.username} - {self.contact.name} at {self.timestamp}"
