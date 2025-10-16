#contacts/serializers.py
from rest_framework import serializers
from .models import Contact

class ContactSerializer(serializers.ModelSerializer):
    class Meta:
        model = Contact
        fields = ['id', 'guardian', 'name', 'profile_picture', 'prerecorded_video']
        read_only_fields = ['guardian']
