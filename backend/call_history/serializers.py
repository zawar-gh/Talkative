#call_history/serializers.py
from rest_framework import serializers
from .models import CallHistory

class CallHistorySerializer(serializers.ModelSerializer):
    class Meta:
        model = CallHistory
        fields = ['id', 'user', 'contact', 'timestamp', 'duration_seconds']
