from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from django.contrib.auth import authenticate
from .models import User

class MyTokenObtainPairSerializer(TokenObtainPairSerializer):
    username_field = User.USERNAME_FIELD

    def validate(self, attrs):
        # Call default validation
        data = super().validate(attrs)
        # Ensure user is active
        if not self.user.is_active:
            raise serializers.ValidationError("User account is disabled.")
        return data
